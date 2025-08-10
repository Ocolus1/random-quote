import { useEffect, useMemo, useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Container, Stack, Typography,
  Fab, Dialog, DialogActions, DialogContent, DialogTitle,
  TextField, IconButton, Snackbar, Alert, CircularProgress, Tooltip, Grid
} from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import AddIcon from "@mui/icons-material/Add";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import { useQuote } from "./hooks/useQuote";
import { useCustomQuotes, type CustomQuote } from "./hooks/useCustomQuotes";

export default function App() {
  const { quote, loading, error, fetchQuote } = useQuote();
  const {
    quotes: customQuotes,
    loading: loadingCustom,
    creating,
    deletingId,
    error: customError,
    message,
    fetchQuotes,
    addQuote,
    deleteQuote,
    clearToast,
  } = useCustomQuotes();

  const [open, setOpen] = useState(false);
  const [play, setPlay] = useState(false);
  const [form, setForm] = useState<CustomQuote>({ quote: "", author: "", category: "" });

  // When play starts, ensure we have quotes
  useEffect(() => {
    if (play && customQuotes.length === 0 && !loadingCustom) fetchQuotes();
  }, [play]);

  const handleAddQuote = async () => {
    if (!form.quote?.trim() || !form.category?.trim()) return;
    await addQuote({
      quote: form.quote.trim(),
      author: form.author?.trim() || "Unknown",
      category: form.category.trim(),
    });
    setForm({ quote: "", author: "", category: "" });
    setOpen(false);
  };

  // random start position helpers
  const viewW = typeof window !== "undefined" ? window.innerWidth : 1200;
  const viewH = typeof window !== "undefined" ? window.innerHeight : 800;
  const startPositions = useMemo(
    () =>
      customQuotes.map(() => ({
        x: Math.random() * Math.max(0, viewW - 360),
        y: Math.random() * Math.max(0, viewH - 200),
      })),
    [customQuotes.length] // regenerate when count changes
  );

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        bgcolor: "background.default",
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(16,185,129,0.15), transparent 40%)",
        display: "flex",
        alignItems: "center",
        py: 6,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 2 }}>
        <Card elevation={6} sx={{ borderRadius: 4, p: { xs: 1, sm: 2 }, backdropFilter: "blur(4px)" }}>
          <CardContent>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <FormatQuoteIcon fontSize="large" />
                <Typography variant="h5" fontWeight={700}>
                  Random Quote
                </Typography>
                <Box flex={1} />
                {/* Play/Pause */}
                <Tooltip title={play ? "Pause floating quotes" : "Show floating quotes"}>
                  <IconButton color="primary" onClick={() => setPlay((p) => !p)}>
                    {play ? <PauseIcon /> : <PlayArrowIcon />}
                  </IconButton>
                </Tooltip>
                {/* Add custom */}
                <Tooltip title="Add custom quote">
                  <Fab color="secondary" size="small" onClick={() => setOpen(true)} sx={{ ml: 1 }}>
                    <AddIcon fontSize="small" />
                  </Fab>
                </Tooltip>
              </Stack>

              {(error || customError) && (
                <Alert severity="error">{error || customError}</Alert>
              )}

              {quote && (
                <>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 500, lineHeight: 1.5, letterSpacing: 0.2 }}
                  >
                    “{quote.quote}”
                  </Typography>

                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="subtitle1" color="text.secondary">
                      — {quote.author}
                    </Typography>
                    <Chip label={quote.category} variant="outlined" sx={{ textTransform: "capitalize", fontWeight: 600 }} />
                  </Stack>
                </>
              )}

              <Box textAlign="right" mt={1}>
                <Button onClick={fetchQuote} variant="contained" endIcon={<AutorenewIcon />} sx={{ borderRadius: 999 }}>
                  {loading ? "Loading..." : "New Quote"}
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mt={2}>
          Tips: Click “New Quote” to see another one. Data loaded from the API.
        </Typography>
      </Container>

      {/* Floating Custom Quotes */}
      {play && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "auto", // allow clicking X
          }}
        >
          {customQuotes.slice(0, 10).map((q, i) => {
            const w = Math.min(340, Math.max(260, Math.floor(window.innerWidth * 0.9))); // keep sane on mobile
            const start = startPositions[i] ?? { x: 40, y: 40 };
            return (
              <motion.div
                key={q.id ?? i}
                initial={{ x: start.x, y: start.y, opacity: 0 }}
                animate={{
                  x: [start.x, Math.random() * Math.max(0, viewW - w)],
                  y: [start.y, Math.random() * Math.max(0, viewH - 180)],
                  opacity: 1,
                }}
                transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                style={{ position: "absolute" }}
              >
                <Card
                  sx={{
                    width: w, maxWidth: 340, minWidth: 280,
                    borderRadius: 3, boxShadow: 6, pointerEvents: "auto",
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <Stack spacing={1}>
                      <Stack direction="row" alignItems="start">
                        <Typography variant="body1" sx={{ pr: 4 }}>
                          “{q.quote}”
                        </Typography>
                        <IconButton
                          size="small"
                          aria-label="delete"
                          sx={{ position: "absolute", top: 4, right: 4 }}
                          onClick={() => q.id && deleteQuote(q.id)}
                          disabled={deletingId === q.id}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" color="text.secondary">— {q.author ?? "Unknown"}</Typography>
                        <Chip size="small" label={q.category} />
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
          {loadingCustom && (
            <Box sx={{ position: "absolute", top: 16, right: 16 }}>
              <CircularProgress size={24} />
            </Box>
          )}
        </Box>
      )}

      {/* Add Quote Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          Add New Quote
          <Typography variant="body2" color="text.secondary">
            Share your own wisdom (or silliness) — author optional.
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ pt: 1 }}>
            <Grid item xs={12}>
              <TextField
                label="Quote"
                placeholder="e.g., Stay hungry, stay foolish."
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                required
                fullWidth
                multiline
                minRows={2}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Author"
                placeholder="Unknown"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Category"
                placeholder="e.g., motivation, humor"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
                fullWidth
                helperText="Used for chips & filtering"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAddQuote} variant="contained" disabled={creating || !form.quote || !form.category}>
            {creating ? "Adding…" : "Add Quote"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Toasts */}
      <Snackbar open={!!message} autoHideDuration={1800} onClose={clearToast} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={clearToast} severity="success" variant="filled">{message}</Alert>
      </Snackbar>
      <Snackbar open={!!customError} autoHideDuration={2500} onClose={clearToast} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={clearToast} severity="error" variant="filled">{customError}</Alert>
      </Snackbar>
    </Box>
  );
}

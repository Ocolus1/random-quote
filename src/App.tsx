import { Box, Button, Card, CardContent, Chip, Container, Stack, Typography, CircularProgress } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { useQuote } from "./hooks/useQuote";


export default function App() {

  const { quote, loading, error, fetchQuote } = useQuote();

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
        py: 6
      }}
    >
      <Container maxWidth="sm">
        <Card
          elevation={6}
          sx={{
            borderRadius: 4,
            p: { xs: 1, sm: 2 },
            backdropFilter: "blur(4px)"
          }}
        >
          <CardContent>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <FormatQuoteIcon fontSize="large" />
                <Typography variant="h5" fontWeight={700}>
                  Random Quote
                </Typography>
              </Stack>
              
              {error && <Typography color="error">{error}</Typography>}
              {quote && (
                <>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 500,
                      lineHeight: 1.5,
                      letterSpacing: 0.2
                    }}
                  >
                    “{quote?.quote}”
                  </Typography>

                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="subtitle1" color="text.secondary">
                      — {quote?.author}
                    </Typography>
                    <Chip
                      label={quote?.category}
                      variant="outlined"
                      sx={{ textTransform: "capitalize", fontWeight: 600 }}
                    />
                  </Stack>
                </>
              )}
              <Box textAlign="right" mt={1}>
                <Button
                  onClick={fetchQuote}
                  variant="contained"
                  endIcon={<AutorenewIcon />}
                  sx={{ borderRadius: 999 }}
                >
                  {loading ? "Loading..." : "New Quote"}
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          textAlign="center"
          mt={2}
        >
          Tips: Click “New Quote” to see another one. Data loaded from the API.
        </Typography>
      </Container>
    </Box>
  );
}

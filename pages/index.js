import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/router";
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
  useTheme,
  Fade,
  Grow,
} from "@mui/material";
import {
  Kitchen as KitchenIcon,
  Inventory as InventoryIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const theme = useTheme();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      // Redirect authenticated users to pantry
      if (currentUser) {
        router.push("/pantry");
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleGetStarted = () => {
    router.push("/auth");
  };

  const handleSignIn = () => {
    router.push("/auth");
  };

  if (loading) {
    return null; // Show nothing while checking auth
  }

  if (user) {
    return null; // Will redirect to /pantry
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          py: { xs: 8, md: 12 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Box>
                  <Typography
                    variant="h1"
                    gutterBottom
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "2.5rem", md: "3.5rem" },
                      mb: 2,
                    }}
                  >
                    GB Pantry Manager
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 4,
                      opacity: 0.95,
                      fontWeight: 400,
                      lineHeight: 1.6,
                    }}
                  >
                    Never waste food again. Track your pantry items, monitor
                    expiration dates, and manage your inventory with ease.
                  </Typography>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={handleGetStarted}
                      sx={{
                        bgcolor: "white",
                        color: "primary.main",
                        px: 4,
                        py: 1.5,
                        fontSize: "1.1rem",
                        "&:hover": {
                          bgcolor: "grey.100",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Get Started
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={handleSignIn}
                      sx={{
                        borderColor: "white",
                        color: "white",
                        px: 4,
                        py: 1.5,
                        fontSize: "1.1rem",
                        "&:hover": {
                          borderColor: "white",
                          bgcolor: "rgba(255,255,255,0.1)",
                        },
                      }}
                    >
                      Sign In
                    </Button>
                  </Stack>
                </Box>
              </Fade>
            </Grid>
            <Grid item xs={12} md={6}>
              <Fade in timeout={1500}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <KitchenIcon sx={{ fontSize: { xs: 180, md: 240 }, opacity: 0.9 }} />
                </Box>
              </Fade>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h2"
            gutterBottom
            sx={{ fontWeight: 600, color: "text.primary" }}
          >
            Everything You Need to Manage Your Pantry
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
            Simple, powerful features to help you organize your kitchen and
            reduce food waste
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {[
            {
              icon: <InventoryIcon sx={{ fontSize: 60 }} />,
              title: "Smart Inventory Tracking",
              description:
                "Keep track of all your pantry items in one place. Add, edit, and organize items by category with ease.",
              delay: 200,
            },
            {
              icon: <ScheduleIcon sx={{ fontSize: 60 }} />,
              title: "Expiration Monitoring",
              description:
                "Get visual alerts for items nearing expiration. Never let food go to waste with our intelligent tracking system.",
              delay: 400,
            },
            {
              icon: <TrendingUpIcon sx={{ fontSize: 60 }} />,
              title: "Usage History",
              description:
                "View your pantry history to understand your consumption patterns and make smarter shopping decisions.",
              delay: 600,
            },
            {
              icon: <KitchenIcon sx={{ fontSize: 60 }} />,
              title: "Easy Organization",
              description:
                "Search, filter, and sort your items by name, category, or expiration date. Find what you need instantly.",
              delay: 800,
            },
          ].map((feature) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <Grow in timeout={feature.delay}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "center",
                    p: 2,
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        color: "primary.main",
                        mb: 2,
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call-to-Action Section */}
      <Box
        sx={{
          bgcolor: "grey.100",
          py: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 600 }}>
              Ready to Get Organized?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Join GB Pantry Manager today and take control of your kitchen inventory
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleGetStarted}
              sx={{
                px: 6,
                py: 2,
                fontSize: "1.2rem",
                boxShadow: 3,
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 6,
                },
              }}
            >
              Get Started Now
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          bgcolor: theme.palette.primary.main,
          color: "white",
          py: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} GB Pantry Manager. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Home;

import React, { useState } from "react";
import { useRouter } from "next/router";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  Link,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Fade,
  Snackbar,
} from "@mui/material";
import { Login as LoginIcon, PersonAdd as PersonAddIcon } from "@mui/icons-material";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [activeTab, setActiveTab] = useState(0); // 0 = Sign In, 1 = Sign Up
  const [openForgotPassword, setOpenForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const router = useRouter();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/pantry");
    } catch (error) {
      if (
        error.code === "auth/wrong-password" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/invalid-credential"
      ) {
        setError("Invalid email or password. Please try again.");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many failed attempts. Please try again later.");
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/pantry");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered. Please sign in instead.");
      } else if (error.code === "auth/weak-password") {
        setError("Password is too weak. Please use a stronger password.");
      } else if (error.code === "auth/invalid-email") {
        setError("Invalid email address.");
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!resetEmail) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setSuccessMessage("Password reset email sent! Check your inbox.");
      setOpenForgotPassword(false);
      setResetEmail("");
      setError("");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setError("No account found with this email address.");
      } else {
        setError("Failed to send reset email. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setError("");
    setEmail("");
    setPassword("");
  };

  const handleForgotPasswordClick = () => {
    setResetEmail(email);
    setOpenForgotPassword(true);
    setError("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={500}>
          <Card
            elevation={8}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                bgcolor: "primary.main",
                color: "white",
                py: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                GB Pantry Manager
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                Manage your pantry with ease
              </Typography>
            </Box>

            <CardContent sx={{ p: 4 }}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{ mb: 3 }}
              >
                <Tab
                  icon={<LoginIcon />}
                  iconPosition="start"
                  label="Sign In"
                  sx={{ fontWeight: 600 }}
                />
                <Tab
                  icon={<PersonAddIcon />}
                  iconPosition="start"
                  label="Sign Up"
                  sx={{ fontWeight: 600 }}
                />
              </Tabs>

              {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                  {error}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={activeTab === 0 ? handleSignIn : handleSignUp}
                noValidate
              >
                <TextField
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  fullWidth
                  margin="normal"
                  autoComplete="email"
                  disabled={loading}
                  InputProps={{
                    sx: { borderRadius: 2 },
                  }}
                />

                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  fullWidth
                  margin="normal"
                  autoComplete={activeTab === 0 ? "current-password" : "new-password"}
                  disabled={loading}
                  helperText={activeTab === 1 ? "Must be at least 6 characters" : ""}
                  InputProps={{
                    sx: { borderRadius: 2 },
                  }}
                />

                {activeTab === 0 && (
                  <Box sx={{ textAlign: "right", mt: 1 }}>
                    <Link
                      component="button"
                      type="button"
                      variant="body2"
                      onClick={handleForgotPasswordClick}
                      sx={{ textDecoration: "none" }}
                    >
                      Forgot Password?
                    </Link>
                  </Box>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={loading}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: "1rem",
                    fontWeight: 600,
                    position: "relative",
                  }}
                >
                  {loading && <CircularProgress size={24} color="inherit" />}
                  {!loading && activeTab === 0 && "Sign In"}
                  {!loading && activeTab === 1 && "Create Account"}
                </Button>
              </Box>

              <Box sx={{ mt: 3, textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                  {activeTab === 0
                    ? "Don't have an account? "
                    : "Already have an account? "}
                  <Link
                    component="button"
                    type="button"
                    onClick={() => setActiveTab(activeTab === 0 ? 1 : 0)}
                    sx={{ fontWeight: 600, textDecoration: "none" }}
                  >
                    {activeTab === 0 ? "Sign Up" : "Sign In"}
                  </Link>
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Fade>
      </Container>

      {/* Forgot Password Dialog */}
      <Dialog
        open={openForgotPassword}
        onClose={() => !loading && setOpenForgotPassword(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Reset Password</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Enter your email address and we&apos;ll send you a link to reset your
            password.
          </Typography>
          <TextField
            autoFocus
            label="Email Address"
            type="email"
            fullWidth
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            disabled={loading}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setOpenForgotPassword(false)}
            disabled={loading}
            color="inherit"
          >
            Cancel
          </Button>
          <Button
            onClick={handleForgotPassword}
            variant="contained"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Send Reset Link"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSuccessMessage("")}
          severity="success"
          variant="filled"
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Auth;

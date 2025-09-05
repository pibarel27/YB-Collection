import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
}

export function AuthDialog({ isOpen, onClose, initialMode = "login" }: AuthDialogProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);

  const handleClose = () => {
    onClose();
    // Reset to login mode after closing
    setTimeout(() => setMode("login"), 200);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md p-0 border-0 bg-transparent shadow-none">
        {mode === "login" ? (
          <LoginForm 
            onClose={handleClose}
            onSwitchToRegister={() => setMode("register")}
          />
        ) : (
          <RegisterForm 
            onClose={handleClose}
            onSwitchToLogin={() => setMode("login")}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
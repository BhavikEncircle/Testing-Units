import { render, screen } from "@testing-library/react";
import LoginForm from "./loginForm";
import { describe, expect, test } from "vitest";

describe("LoginForm Component", () => {
  test("renders login heading", () => {
    render(<LoginForm />);
    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  });

  test("renders username input", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
  });

  test("renders password input", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  test("renders login button", () => {
    render(<LoginForm />);
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  });
});

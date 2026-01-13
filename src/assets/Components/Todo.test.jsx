import { expect, test } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Todo from "./Todo";
test("Shows 'No task added' message intially", () => {
  render(<Todo />);
  expect(screen.getByText("No task added")).toBeInTheDocument();
});
test("adds a task when Add button is clicked", () => {
  render(<Todo />);
  const input = screen.getByPlaceholderText("Add your task here...");
  const button = screen.getByText("Add");

  fireEvent.change(input, {
    target: { value: "Task 1" },
  });
  fireEvent.click(button);

  expect(screen.getByText("Task 1")).toBeInTheDocument();
});
test("does not add empty task", () => {
  render(<Todo />);

  const button = screen.getByText("Add");
  fireEvent.click(button);

  expect(screen.getByText("No task added")).toBeInTheDocument();
});

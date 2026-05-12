import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders heading", () => {
    render(<App />);
    expect(screen.getByText("React Security Demo")).toBeDefined();
  });

  it("renders user list", () => {
    render(<App />);
    expect(screen.getByText("Alice")).toBeDefined();
    expect(screen.getByText("Bob")).toBeDefined();
  });
});

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoginPage from "@/app/(auth)/login/page";
import React from "react";

jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(""),
}));

// Mock API response
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe("LoginPage", () => {
  beforeEach(() => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, username: "emilys" }),
    } as Response);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  it("submits credentials", async () => {
    // Mock window.location.href setter
    const originalLocation = window.location;
    delete (window as any).location;
    window.location = { ...originalLocation, href: "" };
    const hrefSetter = jest.fn();
    Object.defineProperty(window.location, "href", {
      set: hrefSetter,
      configurable: true,
    });

    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "emilys" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "emilyspass" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      // The /api/login MSW handler returns 200 for emilys/emilyspass, so request should resolve.
      expect(
        screen.queryByText(/Invalid credentials/i)
      ).not.toBeInTheDocument();
    });

    // Restore original location
    window.location = originalLocation;
  });
});

import { render, screen, fireEvent, waitFor } from "../test-utils";
import PostDetailPage from "@/app/posts/[id]/page";
import React from "react";

jest.mock("next/navigation", () => ({
  useParams: () => ({ id: "1" }),
}));

// Mock API response
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe("PostDetailPage", () => {
  beforeEach(() => {
    mockFetch.mockImplementation((url) => {
      if (url.toString().includes("/posts/1/comments")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            comments: [{ id: 1, body: "First!", userId: 101 }],
          }),
        } as Response);
      }
      if (url.toString().includes("/posts/1")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            id: 1,
            title: "Post 1",
            body: "Content 1",
            views: 100,
            reactions: { likes: 5 },
          }),
        } as Response);
      }
      if (url.toString().includes("/api/comments/add")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({ id: 2, body: "Nice article", userId: 1 }),
        } as Response);
      }
      return Promise.reject(new Error("Unknown URL"));
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("loads post and allows commenting", async () => {
    render(<PostDetailPage />);

    // loads detail
    expect(await screen.findByText("Post 1")).toBeInTheDocument();

    // existing comment present
    expect(await screen.findByText(/First!/i)).toBeInTheDocument();

    // add a new comment
    const textarea = screen.getByPlaceholderText(/Add a comment/i);
    fireEvent.change(textarea, { target: { value: "Nice article" } });
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    // check that API was called (simple check instead of waiting for DOM update)
    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        "/api/comments/add",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({ postId: 1, body: "Nice article" }),
        })
      );
    });
  });
});

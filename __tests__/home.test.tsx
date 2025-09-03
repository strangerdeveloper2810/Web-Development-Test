import { render, screen, waitFor } from "../test-utils";
import HomePage from "@/app/page";
import React from "react";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(""),
}));

// Mock API response
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe("HomePage", () => {
  beforeEach(() => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        posts: [
          {
            id: 1,
            title: "Post 1",
            body: "Content 1",
            tags: ["test"],
            views: 100,
            reactions: { likes: 5 },
          },
          {
            id: 2,
            title: "Post 2",
            body: "Content 2",
            tags: ["test"],
            views: 200,
            reactions: { likes: 10 },
          },
        ],
        total: 2,
        skip: 0,
        limit: 10,
      }),
    } as Response);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders posts from API", async () => {
    render(<HomePage />);
    // skeleton first
    expect(screen.getByText(/Discover posts/i)).toBeInTheDocument();
    // posts arrive
    expect(await screen.findByText("Post 1")).toBeInTheDocument();
    expect(await screen.findByText("Post 2")).toBeInTheDocument();
  });
});

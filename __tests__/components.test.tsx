import "@testing-library/jest-dom";
import { render, screen } from "../test-utils";
import { PostCard } from "@/components/PostCard";

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(""),
}));

// Mock useQuery from @tanstack/react-query
jest.mock("@tanstack/react-query", () => ({
  useQuery: jest.fn(() => ({
    data: {},
    isLoading: false,
    error: null,
  })),
  QueryClientProvider: ({ children }: { children: React.ReactNode }) =>
    children,
  QueryClient: jest.fn(),
}));

// Test component uses render from test-utils (already wrapped with ReactQuery)

describe("Components", () => {
  const mockPost = {
    id: 1,
    title: "Test Post Title",
    body: "This is a test post body content.",
    tags: ["tech", "test"],
    views: 100,
    reactions: { likes: 5 },
  };

  it("should render PostCard with correct content", () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText("Test Post Title")).toBeInTheDocument();
    expect(
      screen.getByText("This is a test post body content.")
    ).toBeInTheDocument();
    expect(screen.getByText("#tech", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("#test", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("should have a Read button", () => {
    render(<PostCard post={mockPost} />);

    const readButton = screen.getByRole("button", { name: /read/i });
    expect(readButton).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { PostCard } from "@/components/PostCard";
describe("PostCard", () => {
  it("renders title and snippet", () => {
    render(<PostCard post={{ id: 1, title: "Hello", body: "World", reactions: { likes: 10 } }} />);
    expect(screen.getByText(/Hello/)).toBeInTheDocument();
    expect(screen.getByText(/World/)).toBeInTheDocument();
  });
});

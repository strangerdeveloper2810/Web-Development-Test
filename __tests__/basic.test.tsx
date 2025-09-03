import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

describe("Basic Jest Setup", () => {
  it("should render a simple component", () => {
    const TestComponent = () => <div>Hello Jest!</div>;
    render(<TestComponent />);
    expect(screen.getByText("Hello Jest!")).toBeInTheDocument();
  });

  it("should perform basic calculations", () => {
    expect(2 + 2).toBe(4);
    expect("hello".toUpperCase()).toBe("HELLO");
  });
});

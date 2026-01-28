import { render, screen } from "@testing-library/react";
import Hero from "@/components/hero/Hero";

describe("Hero", () => {
  it("renders the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/Win your horserace with TTL supplements/i)).toBeInTheDocument();
  });

  it("renders the Discover CTA link", () => {
    render(<Hero />);
    const cta = screen.getByRole("link", { name: /Discover/i });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "#uniquely-formulated-for-horse-trainers");
  });

  it("renders hero label and subtitle", () => {
    render(<Hero />);
    expect(screen.getByText(/MICROSECONDS MATTER/i)).toBeInTheDocument();
    expect(screen.getByText(/Scientifically formulated racehorse supplements/)).toBeInTheDocument();
  });

  it("uses semantic header", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("header")).toBeInTheDocument();
  });
});

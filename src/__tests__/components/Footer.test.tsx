import { render, screen } from "@testing-library/react";
import Footer from "@/components/Footer";

describe("Footer", () => {
  it("renders Trust in Every Scoop", () => {
    render(<Footer />);
    expect(screen.getByText(/Trust/)).toBeInTheDocument();
    expect(screen.getByText(/Every Scoop/)).toBeInTheDocument();
  });

  it("renders Quick Links section with all links", () => {
    render(<Footer />);
    expect(screen.getByText("Quick Links")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Shop/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /About/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Bundles/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Contact/i })).toBeInTheDocument();
  });

  it("renders Contact us section with email and address", () => {
    render(<Footer />);
    expect(screen.getByText("Contacts us")).toBeInTheDocument();
    expect(screen.getByText(/contact@company\.com/)).toBeInTheDocument();
    expect(screen.getByText(/794 Mcallister St San Francisco/)).toBeInTheDocument();
  });

  it("renders copyright and legal links", () => {
    render(<Footer />);
    expect(screen.getByText(/Copyright © 2024 The Trainer Locker/)).toBeInTheDocument();
    expect(screen.getByText(/All Rights Reserved/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Terms and Conditions/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Privacy Policy/i })).toBeInTheDocument();
  });
});

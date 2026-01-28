import { render, screen } from "@testing-library/react";
import TopNoticeBar from "@/components/TopNoticeBar";

describe("TopNoticeBar", () => {
  it("renders the promotional banner", () => {
    render(<TopNoticeBar />);
    expect(screen.getByText(/UNLOCK THE PRE-RACE PASTE/i)).toBeInTheDocument();
    expect(screen.getByText(/Find the spirit to be finish! 1 FREE with a 7 pack/i)).toBeInTheDocument();
  });

  it("renders an image (flash icon)", () => {
    render(<TopNoticeBar />);
    const img = document.querySelector('img');
    expect(img).toBeInTheDocument();
  });

  it("has accessible structure", () => {
    const { container } = render(<TopNoticeBar />);
    const banner = container.firstChild as HTMLElement;
    expect(banner.tagName).toBe("DIV");
  });
});

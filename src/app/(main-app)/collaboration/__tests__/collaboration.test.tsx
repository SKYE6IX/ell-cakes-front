import { MockedProvider } from "@apollo/client/testing/react";
import { render, screen } from "@testing-library/react";
import Collaboration from "../page";

describe("Collaboration page", () => {
  it("render colaboration content", () => {
    // Arrange
    render(
      <MockedProvider>
        <Collaboration />
      </MockedProvider>,
    );

    // Assert
    const title = screen.getByRole("heading", { level: 2 });
    const pageText = screen.getByTestId("page-text");
    const pageImage = screen.getByTestId("page-image");

    // Act
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent("Мы открыты к сотрудничеству!");

    expect(pageText).toBeInTheDocument();
    expect(pageImage).toBeInTheDocument();
  });
});

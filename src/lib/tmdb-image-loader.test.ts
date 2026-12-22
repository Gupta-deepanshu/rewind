import tmdbImageLoader, { tmdbSize } from "./tmdb-image-loader";

describe("tmdbImageLoader", () => {
  it("picks the smallest TMDB size at least as wide as asked", () => {
    expect(tmdbSize(1)).toBe("w92");
    expect(tmdbSize(185)).toBe("w185");
    expect(tmdbSize(256)).toBe("w342");
    expect(tmdbSize(384)).toBe("w500");
    expect(tmdbSize(640)).toBe("w780");
    expect(tmdbSize(3840)).toBe("w1280");
  });

  it("swaps the size segment of a TMDB URL", () => {
    expect(tmdbImageLoader({ src: "https://image.tmdb.org/t/p/w500/abc.jpg", width: 256 })).toBe("https://image.tmdb.org/t/p/w342/abc.jpg");
    expect(tmdbImageLoader({ src: "https://image.tmdb.org/t/p/original/abc.jpg", width: 96 })).toBe("https://image.tmdb.org/t/p/w154/abc.jpg");
  });

  it("leaves other URLs alone", () => {
    expect(tmdbImageLoader({ src: "/grain.svg", width: 256 })).toBe("/grain.svg");
    expect(tmdbImageLoader({ src: "https://example.com/t/p/w500/abc.jpg", width: 256 })).toBe("https://example.com/t/p/w500/abc.jpg");
  });
});

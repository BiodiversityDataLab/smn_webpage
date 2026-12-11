/* Zoomable board of the SMN future session (8 Dec 2026).
   Tiles + layout (tiles/layout.js) are built by Code/51.05_SMN_at_Conferences/sticky_poster/make_poster.py --site */
(function () {
  if (!window.OpenSeadragon || !window.POSTER) return;
  const P = window.POSTER, W = P.width;

  const viewer = OpenSeadragon({
    id: "board",
    prefixUrl: "https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.0/images/",
    showNavigator: true,
    navigatorPosition: "BOTTOM_RIGHT",
    showRotationControl: false,
    showHomeControl: true,
    showFullPageControl: true,
    maxZoomPixelRatio: 2,
    visibilityRatio: 0.5,
    gestureSettingsMouse: { clickToZoom: false },
    tileSources: {
      Image: {
        xmlns: "http://schemas.microsoft.com/deepzoom/2008",
        Url: "tiles/poster_files/", Format: "jpg", Overlap: "0",
        TileSize: String(P.tileSize),
        Size: { Width: String(W), Height: String(P.height) }
      }
    }
  });

  document.querySelectorAll(".board-jump [data-row]").forEach((b) => b.addEventListener("click", () => {
    const i = Number(b.dataset.row);
    if (i < 0) { viewer.viewport.goHome(); return; }
    const r = P.rows[i];
    viewer.viewport.fitBounds(new OpenSeadragon.Rect(0, (r.y - 50) / W, 1, (r.h + 100) / W));
  }));
})();

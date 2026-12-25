# Pocket Curator

Explore a miniature garden museum in Lens Studio's laptop preview for SPECS 27. Choose a flower, bee, or mushroom to reveal a short nature fact and animate the exhibit. The museum uses a virtual shelf that you can look around in the preview.

**[Walk through the garden exhibits in your browser](https://project-demos.alx21.chatgpt.site/pocket-curator/)** · [Demo source](https://github.com/agammann/pocket-curator/blob/main/docs/try-it.html)

## Watch without installing Lens Studio

[Download the 16-second browser preview (silent MP4)](docs/browser-preview.mp4?raw=true)

The older recording shows a local browser running the project's selection, fact and animation code. It renders the garden meshes with a fixed camera and HTML buttons. Lens Studio and SPECS were not used for this capture. It omits the Lens interface, tracking and music.

- **Flower** sways. Flowers make nectar that attracts pollinators.
- **Bee** hovers and flaps its wings. Bees carry pollen between flowers as they forage.
- **Mushroom** pulses. Mushrooms are the fruiting bodies of some fungi.

The live browser tour moves the camera along the same three-dimensional shelf, centres each exhibit and lets you choose viewpoints at every stop. Use Previous/Next or jump directly to an exhibit; Gallery overview takes you back to the entrance and Reset restores the original view. This is browser-only navigation, not physical Lens Studio tracking.

To try the [browser preview](docs/preview.mjs) yourself, use a checkout of this repository with Node.js 24. Run `node docs/preview.mjs > preview.html` from the project root in a UTF-8 shell and open `preview.html` locally. The [latest source ZIP](https://github.com/agammann/pocket-curator/archive/refs/heads/main.zip) includes this tour; the pinned ZIP below contains the original preview.

## Open the project

1. Install [Lens Studio 5.23.2](https://lensstudio.com/download/v5-23-2), the version used to author the project and exercise its three choices in Preview.
2. Download the [pinned project ZIP](https://codeload.github.com/agammann/pocket-curator/zip/20d0f6ba5e4554a797ea6dcda52433a8278304d1). Before extracting, compare the SHA-256 below with the result of `Get-FileHash .\pocket-curator-20d0f6ba5e4554a797ea6dcda52433a8278304d1.zip` (PowerShell) or `shasum -a 256 pocket-curator-20d0f6ba5e4554a797ea6dcda52433a8278304d1.zip` (macOS). If it matches, extract the full ZIP. Keep `Pocket-Curator.esproj`, `Assets/`, and `Packages/` together. Open `Pocket-Curator.esproj` in Lens Studio.

   ```text
   00c5da1175f1301462953165e37cc4271a30aaf7a1f9097cd3cb9dd4f894fa3f
   ```

3. In the **Preview** panel, choose **Simulation Mode → SPECS 27**. If you use the top-right cogwheel instead, select **Device Type Override → SPECS** (called **Spectacles** in the bundled Interaction Kit README). You should see the shelf and the guide near the initial view. Hover over a guide button and click. **Flower** sways, **Bee** hovers and flaps, and **Mushroom** pulses. Choose a second exhibit to switch the fact and motion.

   ![Selector diagram showing Preview → Simulation Mode → SPECS 27 or the top-right cogwheel → Device Type Override → SPECS](docs/preview-selector.svg)

[Watch all three motions in the browser preview](docs/browser-preview.mp4?raw=true) (16 seconds, silent MP4). This clip shows the project running in a browser. Lens Studio and SPECS were not used.

<video controls preload="metadata" width="640" src="docs/browser-preview.mp4" aria-label="Browser preview of Flower swaying, Bee hovering and flapping, and Mushroom pulsing"></video>

The laptop workflow requires no glasses. The shelf uses a fixed virtual placement and has no physical tabletop detection. The original build recorded a clean Lens Studio compile and runtime log. A clean archive reopen, newer Lens Studio versions, LEAF scenarios, and physical-device tracking, comfort, and audio quality remain unverified.

See the [project notes](Assets/Submission/README.md) for a map of the scene, scripts, and audio. The [third-party notices](Assets/Submission/THIRD-PARTY-NOTICES.md) identify bundled materials and the package redistribution terms that still need confirmation.

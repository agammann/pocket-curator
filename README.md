# Pocket Curator

Explore a miniature garden museum in Lens Studio's laptop preview for SPECS 27. Choose a flower, bee, or mushroom to reveal a short nature fact and animate the exhibit. The museum uses a virtual shelf that you can look around in the preview.

## Open the project

1. Install [Lens Studio 5.23.2](https://lensstudio.com/download/v5-23-2), the version used to author the project and exercise its three choices in Preview.
2. Download the [pinned project ZIP](https://codeload.github.com/agammann/pocket-curator/zip/05212449fa10dcc5ff0958a5852a91d504113689). Before extracting, compare the SHA-256 below with the result of `Get-FileHash .\pocket-curator-05212449fa10dcc5ff0958a5852a91d504113689.zip` (PowerShell) or `shasum -a 256 pocket-curator-05212449fa10dcc5ff0958a5852a91d504113689.zip` (macOS). If it matches, extract the full ZIP. Keep `Pocket-Curator.esproj`, `Assets/`, and `Packages/` together. Open `Pocket-Curator.esproj` in Lens Studio.

   ```text
   9340d9588daf061e90f55c236ebefd0a34fcdbcf4b124f1c96b1ffdcaa59bd3d
   ```

3. In the **Preview** panel, choose **Simulation Mode → SPECS 27**. If you use the top-right cogwheel instead, select **Device Type Override → SPECS** (called **Spectacles** in the bundled Interaction Kit README). You should see the shelf and the guide near the initial view. Hover over a guide button and click. **Flower** sways, **Bee** hovers and flaps, and **Mushroom** pulses. Choose a second exhibit to switch the fact and motion.

The laptop workflow requires no glasses. The shelf uses a fixed virtual placement and has no physical tabletop detection. The original build recorded a clean Lens Studio compile and runtime log. A clean archive reopen, newer Lens Studio versions, LEAF scenarios, and physical-device tracking, comfort, and audio quality remain unverified.

See the [project notes](Assets/Submission/README.md) for a map of the scene, scripts, and audio. The [third-party notices](Assets/Submission/THIRD-PARTY-NOTICES.md) identify bundled materials and the package redistribution terms that still need confirmation.

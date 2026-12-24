# Unity 6 on macOS: install and learn

Dec 23, 2026 · OffsideAI

This guide installs Unity 6.7 LTS by hand on a Mac, then has you drive a simple box cart on your own iPhone. It uses the same tools as The Six, so nothing here is throwaway.

## Before you start

Check these four things first; the macOS version decides which Xcode you can use.

| Check | What you need | Where to look |
| --- | --- | --- |
| Mac | Apple silicon. Unity’s Intel editor is deprecated and cannot build for Vision Pro | Apple menu > About This Mac |
| macOS | 13 or later runs Unity, but Xcode needs a much newer version. Xcode 27 is reported to need macOS 26.6 | Apple menu > About This Mac |
| Memory | 8 GB is Unity’s minimum. 32 GB is a sensible target for The Six (my estimate) | Apple menu > About This Mac |
| Free disk space | About 80 GB for Xcode, Unity, simulators and projects (my estimate) | System Settings > General > Storage |

You also need an Apple account, which OffsideAI’s developer enrolment covers, and a free Unity account.

**Which Unity plan**

- **Unity Personal** is free if revenue and funding over the last 12 months total less than US$200,000. Count the whole company, not only this game.
- **Unity Pro** is needed above that limit, and for immersive Vision Pro apps. A windowed Vision Pro app does not appear to need it, but Unity’s page does not say so directly.

## Install the tools

Install in this order, because Unity’s Apple builds depend on Xcode. Each step ends with a check.

### 1. Xcode

Xcode compiles, signs and installs every Apple build. Unity only generates the Xcode project.

1. Install Xcode from the Mac App Store. Unity 6.7 needs version 26 or later.
2. Open it once and accept the licence.
3. In Xcode > Settings > Components, add the iOS, tvOS and visionOS platforms.
4. In Xcode > Settings, open the accounts page and sign in with the Apple account on OffsideAI’s developer team.
5. Turn off automatic App Store updates, so Xcode does not change under a project.

**Check:** this prints version 26 or later.

```bash
xcodebuild -version
```

If it reports only the command line tools, point it at the full app and try again:

```bash
sudo xcode-select -s /Applications/Xcode.app
```

### 2. Git LFS and Blender

Git LFS stores large art files outside normal Git history. Blender makes the 3D models. With [Homebrew](https://brew.sh) installed, run:

```bash
brew install git git-lfs
git lfs install
brew install --cask blender
```

**Check:** `git lfs version` prints a version, and Blender opens.

### 3. Unity Hub

The Hub installs editor versions side by side and opens each project in the right one.

1. Go to [unity.com/download](https://unity.com/download) and create or sign in to your Unity account.
2. Download the macOS installer, open it and follow its instructions.
3. Open Unity Hub and sign in.
4. In the Hub’s settings, open Licenses. If no licence is listed, add a Personal one, or activate Pro.

**Check:** the Licenses page shows an active licence.

### 4. The Unity editor and its Apple modules

1. In the Hub, select **Installs**, then **Install Editor**.
2. Under **Official releases**, pick the newest **6.7 LTS** (its number starts with `6000.7`) and select **Install**.
3. Tick these modules:
   - iOS Build Support
   - tvOS Build Support
   - visionOS Build Support
   - Visual Studio Code, if offered and you do not have it
   - Documentation, for offline reading
4. Select **Install** and wait. This is a large download.
5. Write down the exact version. Every machine that works on The Six must use the same one.

To add a module later, go to **Installs**, open **Manage** on that editor and select **Manage modules**.

**Check:** the editor appears under Installs with its iOS, tvOS and visionOS modules.

### 5. The code editor

Visual Studio Code is Unity’s default on a Mac.

1. In VS Code, install the **Unity** extension from Microsoft. It brings in the C# extensions it needs.
2. Once you have a project open in Unity, go to **Unity > Settings > External Tools** and set **External Script Editor** to Visual Studio Code.

JetBrains Rider is a stronger C# editor. It is free only for non-commercial use, so The Six would need a paid licence.

### 6. The Unity CLI

The CLI does the Hub’s work from the terminal. Claude Code also uses it to control the editor.

```bash
brew install --cask unity-cli
unity auth login
unity editors -i
unity doctor
```

**Check:** `unity editors -i` lists the editor you installed in step 4.

If you ever rebuild the Mac, `unity install lts -m ios appletv` replaces most of step 4. Add visionOS in the Hub, because Unity’s module list does not show an ID for it.

## Your first project: a box cart

You will build a drivable box, play it on the Mac, then run it on an iPhone. It touches every part of the toolchain once.

### Create the project

1. In the Hub, select **Projects**, then **New project**.
2. Choose your 6.7 editor and the **Universal 3D** template. Universal means the Universal Render Pipeline (URP), which The Six uses.
3. Name it `BoxCart` and create it. The first open is slow while Unity imports everything.

### Learn the five windows

| Window | What it is for |
| --- | --- |
| Hierarchy | Everything in the open scene, as a tree |
| Scene | Where you move around and place things |
| Game | What the player’s camera sees |
| Inspector | Settings of whatever is selected |
| Project | The files on disk, in the `Assets` folder |

### Build the scene

One Unity unit is one metre.

1. Choose **GameObject > 3D Object > Plane**. In the Inspector, set its scale to 20, 1, 20. That is a 200 m square.
2. Choose **GameObject > 3D Object > Cube** and name it `Cart`. Set its position to 0, 1, 0 and its scale to 1.2, 1, 2.4.
3. With `Cart` selected, choose **Add Component > Rigidbody**. This hands it to the physics engine.
4. In the Rigidbody, open **Constraints** and tick **Freeze Rotation** X and Z, so the cart cannot tip over.
5. Add three or four more cubes as buildings, for something to steer around.
6. Select the Main Camera. Set its position to 0, 5, -9 and its rotation to 20, 0, 0.

### Make it drive

1. In the Project window, right-click `Assets` and create a C# script named `BoxCart`.
2. Double-click it and replace its contents with this:

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody))]
public class BoxCart : MonoBehaviour
{
    [SerializeField] float maxSpeed = 11f;   // metres per second, about 40 km/h
    [SerializeField] float turnSpeed = 90f;  // degrees per second
    [SerializeField] Vector3 cameraOffset = new Vector3(0f, 4f, -8f);

    Rigidbody body;
    Transform cam;
    float throttle;
    float steer;

    void Awake()
    {
        body = GetComponent<Rigidbody>();
        cam = Camera.main.transform;
    }

    // Every frame: read input.
    void Update()
    {
        throttle = 0f;
        steer = 0f;

        var keys = Keyboard.current;
        if (keys != null)
        {
            if (keys.wKey.isPressed) throttle += 1f;
            if (keys.sKey.isPressed) throttle -= 1f;
            if (keys.dKey.isPressed) steer += 1f;
            if (keys.aKey.isPressed) steer -= 1f;
        }

        // On a phone: hold a finger down to go, left or right of centre to steer.
        var touch = Touchscreen.current;
        if (touch != null && touch.primaryTouch.press.isPressed)
        {
            float x = touch.primaryTouch.position.ReadValue().x;
            throttle = 1f;
            steer = x / Screen.width * 2f - 1f;
        }
    }

    // Fixed time steps: move physics objects here.
    void FixedUpdate()
    {
        Vector3 velocity = transform.forward * (throttle * maxSpeed);
        velocity.y = body.linearVelocity.y;
        body.linearVelocity = velocity;

        float turn = steer * turnSpeed * Time.fixedDeltaTime;
        body.MoveRotation(body.rotation * Quaternion.Euler(0f, turn, 0f));
    }

    // After everything has moved: follow with the camera.
    void LateUpdate()
    {
        cam.position = transform.position + transform.rotation * cameraOffset;
        cam.LookAt(transform.position + Vector3.up);
    }
}
```

3. Save, return to Unity and wait for it to compile.
4. Drag the script from the Project window onto `Cart`.
5. Press **Play**, click the Game view and drive with W, A, S and D.
6. While it plays, change **Max Speed** in the Inspector and feel the difference.
7. Press **Play** again to stop. Changes made during play are thrown away, so set values you liked again now.
8. Save the scene with Cmd+S.

### Run it on your iPhone

1. Connect the iPhone by cable, unlock it and tap Trust.
2. On the iPhone, turn on **Settings > Privacy & Security > Developer Mode**, then restart when asked. The switch appears only after the phone has started pairing with a Mac.
3. In Unity, open **Edit > Project Settings > Player**. On the iOS tab, set the **Bundle Identifier**, for example `ai.offside.boxcart`.
4. Open **File > Build Profiles** and select **Add Build Profile**. Pick **iOS**, add it, then select **Switch Profile**.
5. Confirm your scene is in the profile’s scene list.
6. Select **Build and Run**, and choose a new folder named `Builds/iOS` inside the project.
7. Xcode opens. If signing fails, select the **Unity-iPhone** target, open **Signing & Capabilities**, tick **Automatically manage signing** and pick OffsideAI’s team. Then press Run.
8. The app opens on the phone. Hold a finger on the screen to drive.

You have now used the whole chain: Unity made an Xcode project, Xcode compiled and signed it, and the phone ran it.

**Apple TV and Vision Pro** work the same way, with a tvOS or visionOS build profile. Without Unity’s visionOS XR package installed, the Vision Pro build is a flat window, which is how The Six ships first there. Apple TV has no Developer Mode; pairing it with Xcode is enough. This script has no game controller support yet, so add that before trying Apple TV.

## How Unity development works

A Unity game is scenes full of objects, and each object is a stack of components. You write some components in C#; Unity supplies the rest.

| Unity idea | Closest thing you know | In The Six |
| --- | --- | --- |
| Scene | A screen, or a loadable page | One 250 m city tile |
| GameObject | An empty container view | The cart, a tree, a shop sign |
| Component | A behaviour attached to that container | Rigidbody, camera, your scripts |
| Prefab | A reusable component definition with instances | One facade module, used thousands of times |
| ScriptableObject | A typed config file | Cart handling settings, quality tiers |
| Material and shader | A stylesheet for surfaces | Brick, glass, asphalt |
| Package | An npm or Swift package | Input System, Addressables |
| Build profile | A build target with its own settings | iPhone, Apple TV, Vision Pro |

**The daily loop**

1. Change a script or a scene.
2. Wait for the compile, then press Play.
3. Tune values live in the Inspector.
4. Stop, set the good values, save and commit.
5. Build to a real device often. Frame rate in the editor says nothing about the phone.

**What goes in Git**

- Commit `Assets`, `Packages` and `ProjectSettings`, including every `.meta` file. Unity uses those files to link assets, and losing one breaks references.
- Ignore `Library`, `Temp`, `Logs`, `UserSettings` and `Builds`. Unity recreates them.
- Track large files with LFS before the first commit that contains them:

```bash
git lfs track "*.fbx" "*.png" "*.exr" "*.wav" "*.psd"
git add .gitattributes
```

## Learning path

Each exercise extends the box cart and teaches one system The Six depends on. Do them in order, by hand, before reading Claude Code’s version.

- [ ] **Prefabs.** Turn one building into a prefab, place 50, then change them all at once.
- [ ] **Input System.** Replace the key checks with an action map that also supports a game controller.
- [ ] **Blender to Unity.** Model a simple cart in metres, export FBX and swap it for the box.
- [ ] **Materials and light.** Add a scanned brick and an asphalt material, a sun, and a reflection probe.
- [ ] **Baked light.** Bake Adaptive Probe Volumes for the scene, and compare it with the bake turned off.
- [ ] **Suspension.** Replace the velocity code with four raycast springs. This is the real cart’s design.
- [ ] **Streaming.** Split the ground into four scenes, then load and unload them by distance with Addressables.
- [ ] **Interface.** Show speed and a place name card with UI Toolkit.
- [ ] **Profiling.** Connect the Profiler to the iPhone and find the most expensive thing in a frame.
- [ ] **Command-line build.** Write an editor script that builds iOS, and run it with no window open.

**Free courses from Unity**

- [Unity Essentials](https://learn.unity.com/pathway/unity-essentials) is listed at two weeks. Start here; an experienced developer should finish sooner.
- [Junior Programmer](https://learn.unity.com/pathway/junior-programmer) is listed at 12 weeks and assumes you are new to code. Use it as a reference for physics and scene lessons.
- [Creative Core](https://learn.unity.com/pathway/creative-core) is listed at 10 weeks. Its lighting and shader lessons matter most for the photoreal look.

## Connect Claude Code

Do this last, once the box cart runs on your phone, so you can judge what Claude Code changes.

1. Inside a Claude Code session, install Unity’s official plugin:

```text
/plugin marketplace add Unity-Technologies/unity-agent-plugin
/plugin install unity@unity-agent-plugin
```

2. In a terminal, from the Unity project folder with the project open in Unity, run:

```bash
unity pipeline install
unity status
```

3. Ask for something small, such as “add a second camera above the cart”, and read the change before keeping it.

Then start The Six with the kickoff prompt in the [PRD and handoff](https://claude.ai/artifact/HwVJPywW22PAexNhh4MvC8).

## If something goes wrong

| Symptom | Likely cause and fix |
| --- | --- |
| iOS is missing from Build Profiles | The module is not installed. Add it in the Hub under Manage modules, then restart the editor |
| Manage modules is missing in the Hub | The editor was not installed through the Hub. Reinstall it there |
| Xcode says signing requires a development team | Pick the team under Signing & Capabilities on the Unity-iPhone target |
| Xcode says the bundle identifier is not available | Someone else uses it. Choose another in Unity’s Player settings and rebuild |
| The phone says Untrusted Developer | Settings > General > VPN & Device Management, then trust the certificate |
| Developer Mode is not in Settings | Connect the phone to the Mac with Xcode open, then look again |
| Everything turned pink | The material uses a shader URP does not support. Switch it to URP Lit |
| Keys do nothing in Play mode | Click the Game view first. Then check that the script is on `Cart` |
| Xcode changes vanish after a rebuild | Unity regenerates that project. Change settings in Unity, not Xcode |
| The project will not open or behaves oddly | Close Unity, delete the `Library` folder and reopen. It is rebuilt, slowly |

**App Store uploads.** Apple requires Xcode 26 or later now. From April 2027 it is reported to require the iOS 27 SDK, which means Xcode 27, so plan that upgrade before The Six is submitted.

**Not tested here.** These steps come from Unity’s and Apple’s documentation, and the script has not been run in Unity 6.7. Button names can differ slightly between versions.

## Sources

- Unity setup: [6.7 system requirements](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements), [install the Hub](https://docs.unity.com/ja-jp/hub/install-hub-win-mac), [install an editor](https://docs.unity.com/hub/add-editor), [Unity CLI](https://docs.unity.com/en-us/unity-cli/use-unity-cli), [module IDs](https://docs.unity.com/en-us/hub/hub-cli-reference).
- Unity builds: [build for iOS](https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/iphone/ios-building-and-delivering/build-process), [visionOS](https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/vision-os), [Claude Code plugin](https://docs.unity.com/en-us/ai/unity-plugin/claude-code).
- Plans: [Unity Personal](https://unity.com/products/unity-personal), [Rider for Unity](https://jetbrains.com/unity).
- Apple: [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device).
- Reported Xcode dates: [Xcode 27 and macOS 26.6](https://github.com/unoplatform/uno.check/issues/604), [iOS 27 SDK from April 2027](https://visualinnovate.com/en/updates/apple/app-store-sdk-minimum-requirement/).

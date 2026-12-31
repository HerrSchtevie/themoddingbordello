> **Disclaimer:**  
> This guide was originally assembled using **Journals of Jyggalag** as the reference list.  
> While the instructions apply across all **Modding Bordello** modlists, some screenshots, plugin orders, or plugin numbers may differ slightly between lists. The core process and steps remain the same.

This modlist comes preconfigured with a complete controller setup using a curated selection of mods — including **Layout 406**, **Wheeler**, **Gamepad++**, and others — to deliver a modern, responsive Skyrim controller experience.

> **These mods are disabled by default in any Modding Bordello list.** Enable them first (next section), or most of the buttons below will do nothing.

![image](https://github.com/user-attachments/assets/20d6e360-5f30-40b5-83d4-60fc865f1a43)



---

## Enabling Controller Support

1. In **MO2**, scroll to the **`Controller Support`** separator in the left pane.
2. Enable all of these mods:
   - `Gamepad++`
   - `Wheeler - Quick Action Wheel Of Skyrim`
   - `WHEELER - Refined`
   - `Dragonborn - Wheeler Reskin`
   - `Dragonborn - Wheeler Reskin Edge UI Colors`
   - `Complete Controller Setup`
3. In the **right-side plugin pane**, drag the two new plugins into their groups:
   - `Gamepad++.esp` goes in the **User Interface** group
   - `CompleteControllerSetup.esl` goes in the **Master Plugins** group

A list update disables these mods again, so repeat the steps after updating.

---

## Where to Get More Info

For more information on each controller mod:
1. Open **Mod Organizer 2**
2. Right-click any controller-related mod
3. Click **"Visit Nexus"** — each mod page provides additional customization and compatibility information

---

## Default Layout

By default, the controller is mapped according to **Layout 406**:

![controller2](https://github.com/user-attachments/assets/5e238a68-32c1-473d-bc53-d2b4a693c945)

> You can view this layout anytime at:  
> `<your list's folder>\mods\Complete Controller Setup\Layout 406.jpg`

---

## Customizing the Controller Setup

If you want a different button layout, reinstalling the mod is only half the job. Every list ships its own button map in its settings mod, named `MCM and INI Settings` with your list's letters in front (for example `TOT - MCM and INI Settings`). That copy wins over `Complete Controller Setup`, so a new layout stays partly hidden until you hide our copy.

1. In **MO2**, find `Complete Controller Setup` in the left pane, right-click it and choose **Reinstall Mod**.
2. Pick your new layout in the installer. If MO2 asks whether to merge or replace, choose **Replace** and keep the mod name as it is.
3. Double-click your list's `MCM and INI Settings` mod and open the **Filetree** tab.
4. Right-click each of these files and choose **Hide**:
   - `interface\controls\pc\controlmap.txt`
   - `SKSE\Plugins\TK Dodge RE.ini` (VOV has no dodge mod, so it does not have this file)
5. Make sure `Complete Controller Setup` is still enabled, then launch the game.

The layout picture in the mod's folder changes to match your choice.

**What else changes when you hide those two files:**

- **F5 and F9** go back to Skyrim's own quicksave and quickload, on the same keys Skyrim Save System Overhaul 3 uses. In game, open the Controls menu and move Quicksave and Quickload to keys you never press.
- **Sprint on the keyboard** goes back to `Left Alt`. Set it again in the Controls menu if you also play with a keyboard.
- **Dodge** follows the new layout's button only. Tapping sprint no longer dodges, and the dodge becomes a roll instead of a step.

To go back, choose **Unhide** on both files and reinstall the mod with its original layout. A list update also restores the original setup.

> **Note:** The current layout was hand-picked for compatibility with other mods in the list. Changing the setup may require adjusting other settings. This falls under **Rule 11**, so changes are at your own risk.

---

## Wheeler Setup

**Wheeler** is a radial menu system designed for gamepads.

- Visit the [Wheeler Nexus Page](https://www.nexusmods.com/skyrimspecialedition/mods/97345) for in-depth usage instructions. The lists run it with [WHEELER - Refined](https://www.nexusmods.com/skyrimspecialedition/mods/167380) on top.
- Refer to the diagram above for default button assignments.

> **In-game:** Press the `Home` key on your keyboard to open **dMenu**, which provides Wheeler customization options such as wheel behavior and slot assignment.

---

## In-Game Configuration Tools

This modlist includes several tools to help you tailor your controller experience:

- **Complete Controller Setup (MCM):**  
  View a full visual of your current controller layout in-game.

- **Gamepad++ (MCM):**  
  Customize hotkeys and input combos.  
  > *I left this untouched by default so you can freely assign hotkeys based on personal preference.*

- **dMenu (via Home Key):**  
  Press the `Home` key in-game to open **dMenu**, where you can adjust Wheeler settings and quick access inputs.

---

## Button Mapping

| **Button** | **Function** |
|---|---|
| **LT** | Left Attack |
| **RT** | Right Attack |
| **LB** | Open Wheeler |
| **RB** | Power Attack |
| **Start** | Pause Menu |
| **Back** | Tween Menu |
| **LS (Hold)** | Sprint |
| **LS (Tap)** | Dodge |
| **RS (Press)** | Lock on Target (Hold to Change POV) |
| **A** | Activate / Interact |
| **B** | Dodge |
| **X** | Sheathe / Unsheathe Weapon |
| **Y** | Jump |
| **DPad Left** | Double Tap = Quick Light |
| **DPad Right** | Double Tap = Call Horse |

> **Two dodge buttons:** both `B` and a quick tap of `LS` dodge. The tap comes from the lists' "tap Sprint to dodge" setting, which works the same way on the keyboard. To dodge with `B` only, see **Change Dodge Key** in your list's gameplay guide: set `EnableSprintKeyDodge = false` and leave the dodge hotkey at `277`, which is `B`.

> **On VOV:** Visions of Vaermina is a visuals-only list with no combat or horse mods, so dodge, the one-button power attack, dual wield parry and call horse do nothing there.

---

## Wheeler-Specific Controls

| Control Combo                | Function                                  |
|-----------------------------|-------------------------------------------|
| **LT / RT**                 | Left/Right Equip                          |
| **RB**                      | Next Wheel                                |
| **A**                       | Add Item Slot                             |
| **Y**                       | Add Wheel                                 |
| **X**                       | Open Wheeler in Menus                     |
| **LS / RS**                 | Move Wheel Back/Forward                   |
| **DPad Left / Right**              | Previous / Next Item                      |
| **DPad Up / Down**              | Move Slot Back/Forward                    |

---

## Combo Inputs

| Input Combo | Function |
|---|---|
| **B + DPad Up** | Skills |
| **B + DPad Down** | Map |
| **B + DPad Left** | Magic |
| **B + DPad Right** | Items |
| **A + RT** | Shout / Power |
| **A + LS** | Sneak |
| **LS + RS** | Auto-move |
| **LT + RT** | Dual Wield Parry |
| **B + Back** | Wait Menu |
| **B + Start** | Favorites Menu |

---

## Keyboard and Mouse Mapping

For detailed keyboard and mouse mapping, press `F11` in-game to open the [Hotkey Reminder](https://www.nexusmods.com/skyrimspecialedition/mods/115853), or visit the [SOS Keyboard Guide](/guides/sos-keyboard-guide).  

> Note: the controller layout shown on this reminder is **not accurate** — which is why this guide exists.  
For the correct controller layout, open the [Complete Controller Setup](https://www.nexusmods.com/skyrimspecialedition/mods/99978) MCM menu in-game.  

---

## Summary

Your controller setup is now fully configured for your list, using:
- A modern, visual layout
- Modular input via Wheeler
- Compatibility with True Directional Movement, Target Lock, TK Dodge, and more

> If you wish to change your setup, follow [Customizing the Controller Setup](#customizing-the-controller-setup) above and explore the related MCMs and Nexus pages. Just remember: any customization falls under **Rule 11**, so you're on your own from there.

Happy gaming!
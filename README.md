# Solar System Explorer 3D

An interactive solar system web application built with HTML, CSS, and JavaScript. It shows animated planetary motion, natural satellites, clickable object facts, 3D-style depth effects, orbit paths, motion trails, zoom and pan controls, and adjustable system scaling.


![](./assests/main.jpg)

## live Demo at : [Click Here: Solar System](https://abyshergill.github.io/Solar_System/)
## Features

* Animated Sun, planets, and natural satellites
* Clickable Sun, planets, and moons with fact panel
* 3D-style orbital view using perspective tilt
* Adjustable solar system size
* Zoom and pan interaction
* Dashed, solid, or hidden orbit path display
* Planet and moon motion trails
* Atmospheric glow, lighting, and shading effects
* Saturn ring rendering with front and back layering
* Sidebar quick access for all major planets
* Speed control and pause/resume option
* Mobile-friendly touch support


## Included Celestial Objects

### Star

* The Sun

### Planets

* Mercury
* Venus
* Earth
* Mars
* Jupiter
* Saturn
* Uranus
* Neptune

### Natural Satellites

* Earth: The Moon
* Mars: Phobos, Deimos
* Jupiter: Io, Europa, Ganymede, Callisto
* Saturn: Mimas, Enceladus, Titan, Rhea
* Uranus: Miranda, Ariel, Titania
* Neptune: Triton, Proteus

## Controls

* Click any object to open its information panel
* Drag to pan around the solar system
* Scroll mouse wheel to zoom in or out
* Pause button to stop or resume animation
* Speed slider to control orbital animation speed
* Size buttons to increase or decrease the overall solar system scale
* 3D Tilt slider to change the orbital viewing angle
* Orbit button to switch between dashed, solid, and hidden path lines
* Reset button to restore the default view

## Project Structure

This project is currently implemented as a single-file application:

```text
css/style.css  
js/script.js
index.html
```

The file contains:

* HTML structure for the canvas, control bar, sidebar, and info panel
* CSS for layout, visual styling, and responsive behavior
* JavaScript for animation, rendering, interaction, and object data

## How to Run

### Directly in a browser

1. Download or Clone the project the project file.
2. Double-click the index.hmtl file, or open it in any modern browser.

## Recommended Browsers

* Google Chrome
* Microsoft Edge
* Firefox
* Safari

A modern browser with Canvas support is recommended for the best experience.

## Main Visual Effects

* 3D orbital tilt effect using ellipse projection
* Depth-based scaling and brightness for front/back motion
* Planet glow and atmospheric halos
* Highlight and shadow shading for a round 3D appearance
* Animated motion trails for planets and moons
* Ring rendering for Saturn and Uranus
* Twinkling star background and space glow styling

## Customization Ideas

You can extend this project by adding:

* Pluto and dwarf planets
* More moons for each planet
* Labels that stay visible all the time
* Background music or sound effects
* Day and night theme switching
* Follow-camera mode for a selected planet
* Real orbital period scaling options
* Educational quiz mode

## Notes

* Planet sizes, distances, and speeds are visually adjusted for interactive display and are not to exact scientific scale
* The application is designed to balance realism, readability, and smooth animation

## License  | MIT 

This project can be used for learning, demo, and personal project purposes. 
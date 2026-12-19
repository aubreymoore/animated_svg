# README.md

This repository was built to host an animated plot on a GitHub page at [https://aubreymoore.github.io/animated_svg/pca.html](https://aubreymoore.github.io/animated_svg/pca.html).
Please have a look at the [animated plot](https://aubreymoore.github.io/animated_svg/pca.html) and then read the details below.

I am working on a project to automatically detect coconut rhinoceros beetle (CRB) damage to coconut palm trees extracted from digital images by the SAM segmentation model.
For details, see [this presentation](https://zenodo.org/records/22984117). 

In 2025, 3,985 images were recorded during a an [automated roadside CRB damage survey of Efate Island](https://github.com/aubreymoore/Efate2025). SAM detected 11,913 coconut palm trees and returned a silhouettes (segregation masks) for each one.
A shape descriptor consisting of the first six Hu invariant moments was calculated for each silhouette. Five hundred silhouetttes were selected at random to serve as a training set.

During exploratory data analysis of the training dataset, principal component analysis (PCA) was performed on the shape descriptors to look for clustering of different tree shapes. 
Here is a static plot of the PCA results:

![](temp.svg)

You probably notice that the points in this plot look strange.
That is because they are not regular point symbols, but miniature images of actual tree silhouettes.
Because the plot is saved as SVG (scalable vector graphics) format, you can zoom in to see the shape of each tree in detail.
To make exploring the plot a little easier I put together a [web page with buttons you can press to automate zooming in and out](https://aubreymoore.github.io/animated_svg/pca.html).

You can also freely explore the [raw SVG image](https://aubreymoore.github.io/animated_svg/temp.svg) if your browser can handle SVG images at high zoom levels. 
The best solution for me is to use Chrome (actually Chromium) with the SVG Navigator extension loaded. This setup allows me to zoom in by 122,100,000,000% before failure!

## Results
- There are 3 distinct shape clusters. I have not yet figured out what is happening here.
- Live trees and dead trees seem to spatially segregated, indicating that building an efficient classification model to differentiate between for the 2 classes likely.
- There is widespread noise in the form of odd shapes which appear to be the result of occlusions (adjacent objects glommed together).
There are 6 instances apparent when the `live trees` button is pressed and 3  instances apparent when the `dead trees` button is pressed.
Noisy shapes need to be detected and removed from the dataset.
- Distinctive v-shaped cuts, indicating CRB adult feeding, are evident in the tree shape displayed after the `live tree` button is pressed.                                    

## Technical Notes

### Files
- pca.html
    - the actual web page
    - uses script.js and style.js
- script.js
    - javascript which implements buttons and animation
    - reads the svg file specified in the `svg_path` constant
- style.css
    - controls appearance of html elements
- temp.svg
    - stand-alone svg file created by `crb-2026-05-13/pca.ipynb`
    - generates a vector image of a PCA scatter plot which uses tree shape icons as point markers
    - fill color for individual icons may be set to differentiate among classes of tree shapes

### Local Testing
Easiest way to launch a simple web browser for local testing is:
```
python3 -m http.server 8000
```
Then open PCA.html in a browser at `localhost:8000/PCA.html`
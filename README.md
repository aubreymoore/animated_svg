# README.md

This repository was built to host an animated SVG on a GitHub page at [https://aubreymoore.github.io/animated_svg/pca.html](https://aubreymoore.github.io/animated_svg/pca.html).

I am working on a project to automatically detect coconut rhinoceros beetle (CRB) damage to coconut palm trees extracted from digital images by the SAM segmentation model.
For details, see [this presentation](https://zenodo.org/records/22984117). 

In 2024, several thousand images were recorded during a an automated roadside CRB damage survey of Efate Island. 
Five hundred tree silhouettes (segregation masks returned by SAM) were selected at random to use as a training set. A shape descriptor consisting of the first six Hu invariant moments was calculated for each silhouette.

During exploratory data analysis, principal component analysis (PCA) was performed on the shape descriptors to look for clustering of different tree shapes. 
Here is a plot of the PCA results:

![](temp.svg)

You probably notice that the points in this plot look strange.
That is because they are not points, but miniature images of actual tree silhouettes.
Thanks to the magic of scalable vector graphics you can zoom in to see the shape of each tree.
To make exploring the plot a little easier I put together a [web page with buttons you can press to automate zooming in and out](https://aubreymoore.github.io/animated_svg/pca.html).




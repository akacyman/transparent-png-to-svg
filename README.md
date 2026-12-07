This project converts transparent png files to much smaller svg files

It uses a combination of node.js the image-size library and adobe jsx

Prerequitistes
==============

Adobe 2026 or later - (though this could be edited to fit different versions)
Node

Set up
======

1. Install node
---------------

npm install

2. Install image-size library
------------------------------

npm install image-size

Run the Conversion
==================

1. Put all you transparent png files in the input folder


2. Run terminal command: 
	node pipeline.js

3. After photoshop opens and cycles thorugh png images it will prompt user for

	"Batch complete"
	Hit OK

4. SVG files are located in output folder

Under the hood
==============

So the pipeline initially uses photoshop to export two working file

1.  A flattened jpeg with transparency appearing as white space

2.  A flattend black and white jpeg with black representing visible section and white representing opacity of 0.  grey will represent opacity between 0 and 1.

Node then steps up to bat

3.  Node then uses these two files exported from photoshop to create an svg file.  The flattened image is masked by mask image.

4.  Final svg converts the images to base64 so the svg is self contained.

5.  May not render accurately if there are opacities between 0 and 1.  EG a a fade out.
# transparent-png-to-svg
converts large transparent pngs to much smaller svg files

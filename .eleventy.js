module.exports = function (eleventyConfig) {
	// the default is "copy"
	eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
};

module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy('css')
  eleventyConfig.addPassthroughCopy('fonts')
  eleventyConfig.addPassthroughCopy('images')
  return {
    passthroughFileCopy: true
  }
}
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");

module.exports = function (eleventyConfig) {
	eleventyConfig.addPlugin(eleventyImageTransformPlugin);
};

// Import fast-glob package
const fg = require('fast-glob');

// Run search for images in articles and all subdirectories
const articleImages = fg.sync(['articles/**/*.{jpg,jpeg,png,webp,avif}']);

//Create collections so you can access the data in your templates
module.exports = function(eleventyConfig) {

  //Create collection of gallery images
  eleventyConfig.addCollection('article_images', function(collection) {
    return articleImages;
  });

};
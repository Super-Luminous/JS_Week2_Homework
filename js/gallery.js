/*Name this external file gallery.js*/

function upDate(previewPic)
{
 /* In this function you should 

    1) change the url for the background image of the div with the id = "image" 
    to the source file of the preview image
    
    2) Change the text  of the div with the id = "image" 
    to the alt text of the preview image 
    */
  
    var element = document.getElementById('image');
    var path = previewPic.src;

    element.style.backgroundColor = 'red';
    element.style.backgroundImage = "url(" + path + ")";
    element.textContent = previewPic.alt;

    console.log("upDate: Set 'image' to: " + path + " If you set red, that means the path is url is invalid.");
}

function unDo()
{
     /* In this function you should 
    1) Update the url for the background image of the div with the id = "image" 
    back to the orginal-image.  You can use the css code to see what that original URL was
    
    2) Change the text  of the div with the id = "image" 
    back to the original text.  You can use the html code to see what that original text was
    */
    
    var element = document.getElementById('image');
    element.style.backgroundImage = "none";
    element.style.backgroundColor = '#8e68ff';
    element.textContent = "Hover over an image below to display here."

}
// desktop nav drop down animation
// this animation is basically a copy of the drop down animation on the mission page

function setDropDown(element, open, prevAnimation) {
    if (prevAnimation) prevAnimation.cancel();
    const targetHeight = element.scrollHeight;

    const anim = element.animate(

        [
            {height: `${element.offsetHeight}px`, borderRightWidth: open ? "0px" : "4px", borderLeftWidth: open ? "0px" : "4px", borderBottomWidth: open ? "0px" : "4px"},
            {height: open ? `${targetHeight}px`:`0px`, borderRightWidth: open ? "4px" : "0px", borderLeftWidth: open ? "4px" : "0px", borderBottomWidth: open ? "4px" : "0px"}
        ],
        {
            duration: 400,
            easing: "ease"
        }
    );

    anim.onfinish = () => {
        element.style.height = open ? `${targetHeight}px`:`0px`;
        element.style.borderRightWidth = open ? "4px" : "0px";
        element.style.borderLeftWidth = open ? "4px" : "0px";
        element.style.borderBottomWidth = open ? "4px" : "0px";
    };

    return anim;
}

// bottom corners open on drop down header - animation

function setSharpCorners(element, sharp, prevAnimation) {
    if(prevAnimation) prevAnimation.cancel();

    return element.animate(

        [
            {borderBottomLeftRadius: sharp ? "8px":"0px", borderBottomRightRadius: sharp ? "8px":"0px"},
            {borderBottomLeftRadius: sharp ? "0px":"8px", borderBottomRightRadius: sharp ? "0px":"8px"}
        ],
        {
            duration: sharp ? 100 : 600,
            easing: sharp ? "ease" : "ease-in",
            fill: "forwards"
        }
    );
}

 // click event listener to activate the animations

 document.querySelectorAll(".desktop-nav-container").forEach((menu) => {
    const divElem = menu.querySelector(".nav-desktop-content");
    const headerElem = menu.querySelector(".nav-desktop");
    if (!divElem || !headerElem) return;

    let cornerAnimation = null;
    let dropDownAnimation = null;

    let isOpen = false;
    
    headerElem.addEventListener("click", () => {
        isOpen = !isOpen;
        dropDownAnimation = setDropDown(divElem, isOpen, dropDownAnimation);
        cornerAnimation = setSharpCorners(headerElem, isOpen, cornerAnimation);
    });

});
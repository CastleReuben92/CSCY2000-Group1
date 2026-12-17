// drop down animations on the mission page

function setDropDown(element, open, prevAnimation) {
    if (prevAnimation) prevAnimation.cancel();
    const targetHeight = element.scrollHeight;

    const anim = element.animate(

        [
            {height: `${element.offsetHeight}px`, borderTopWidth: open ? "0px" : "2px"},
            {height: open ? `${targetHeight}px`:`0px`, borderTopWidth: open ? "2px" : "0px"}
        ],
        {
            duration: 400,
            easing: "ease"
        }
    );

    anim.onfinish = () => {
        element.style.height = open ? `${targetHeight}px`:`0px`;
        element.style.borderTopWidth = open ? "2px" : "0px";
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

 document.querySelectorAll(".drop-down-menu").forEach((menu) => {
    const divElem = menu.querySelector(".drop-down");
    const headerElem = menu.querySelector(".drop-down-header");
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
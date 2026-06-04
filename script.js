//js form validation
function formvalidation()
{
	let title=document.getElementById("title").value.trim();
	let em=document.getElementById("em").value.trim();
	let mss=document.getElementById("mess").value.trim();
	if(title==="")
	{
		alert("Message title is required");
		return false;
	}
	if(em==="")
	{
		alert("Email is required");
		return false;
	}
	if(mss==="")
	{
		alert("Message is required");
		return false;
	}
	return true;
}
// menu toggler
function toggleMenu() {
            const menu = document.getElementById("mobileMenu");
            menu.classList.toggle("active");
        }
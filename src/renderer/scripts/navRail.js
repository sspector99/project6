const navRail = document.getElementById("nav-rail");

navRail.addEventListener("click", (event) => {
	const clickedItem = event.target.closest("m3e-nav-item");
	if (!clickedItem) return;

	const value = clickedItem.getAttribute("value");

	const pages = document.getElementsByClassName("page");

	for (page of pages) {
		page.style.display = "none";
	}

	function showHideDivs() {
		const div = document.getElementById(`page-${value}`);

		div.style.display = "block";
	}

	showHideDivs();
});

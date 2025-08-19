function applyBodyStyle() {
	const body = document.body;
	
	if (!body) {
		console.warn('There is no body element');
		return;
	}
	
	body.style.margin = '0'; // removing default margin applied to the body element 
	body.style.backgroundColor = '#F7EDDC';
	body.style.color = '#463F32';
	body.style.textShadow = '2px 0 2px #FBF6EE'; // offset-x | offset-y | blur-radius | color
	body.style.textIndent = '15px';
}

function renderHeader(menuItems, headerId) {
	if (!Array.isArray(menuItems) || typeof headerId !== 'string') {
		console.error("menuItems has to be an array and elementId has to be a string");
		return;
	}

	const header = document.getElementById(headerId);
	
	if (!header) {
		console.warn(`There is no element with the id ${elementId}`);
		return;
	}
	
	let html = `
			<div class="title">
				<a class="title-anchor" href="index.html">Mihai Acasandrei</a>
			</div>
			<div id="menu-bar">
	`;
	
	/* 
		forEach argument-1: current item
				argument-2: current index
				argument-3: the entire array
	*/
	menuItems.forEach(item => {
		html += `
			<a class="menu-item" href=${item.link}>${item.name}</a>
		`
	});
	
	html += '</div>';
	header.innerHTML += html;
}

function renderFooter(footerId) {
	if (typeof footerId !== 'string') {
		console.error(`footerId has to be a string`);
		return;
	}

	const footer = document.getElementById(footerId);
	
	if (!footer) {
		console.warn(`There is no element with the id ${footerId}`);
		return;
	}
	
	const year = new Date().getFullYear();
	footer.innerHTML += `
		Copyright &#169; ${year} | Mihai Acasandrei
	`;
}

const menuItems = [
	{name: "Posts", link: "postsPreview.html"},
	{name: "My town", link: "town.html"},
];

applyBodyStyle();
renderHeader(menuItems, 'header');
renderFooter('footer');
  var METADATA = {};

  async function loadData() {
    let response = await fetch('./productMetaData.json');
    METADATA = await response.json();
    renderBanner(); // call render only after data loads
    renderCategories(); // render all product categories
  }

  function renderBanner() {
    let banner = METADATA.rows.find(row => row.category === "BANNER");
    let bannerContainer = document.querySelector('.banner-container');

    if (!bannerContainer) return;

    if (banner) {
      banner.products.forEach(product => {
        let div = document.createElement('div');
        div.innerHTML = `<div class="@[480px]:px-4 @[480px]:py-3">
                <div
                  class="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-slate-50 @[480px]:rounded-lg min-h-80"
                  style='background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 25%), url("${product.thumbnail_url}");'
                >
                  <div class="flex p-4"><p class="text-white tracking-light text-[28px] font-bold leading-tight">${product.title}</p></div>
                </div>
              </div>`;
        bannerContainer.appendChild(div);
      });
    }
  }

  function renderCategories() {
    let categoriesContainer = document.querySelector('.category-container');
    if (!categoriesContainer) return;

    // Clear existing content except the banner
    categoriesContainer.innerHTML = '';

    // Render each category except BANNER
    METADATA.rows.forEach(row => {
      if (row.category !== "BANNER") {
        // Create category section
        let categorySection = document.createElement('div');
        categorySection.innerHTML = `
          <h2 class="text-[#0d141c] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            ${row.category}
          </h2>
          <div class="flex overflow-y-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div class="flex items-stretch p-4 gap-3" id="products-${row.category.replace(/\s+/g, '-').toLowerCase()}">
            </div>
          </div>
        `;
        categoriesContainer.appendChild(categorySection);

        // Get the products container for this category
        let productsContainer = document.getElementById(`products-${row.category.replace(/\s+/g, '-').toLowerCase()}`);
        
        // Render products for this category
        row.products.forEach(product => {
          let productDiv = document.createElement('div');
          productDiv.innerHTML = `
            <div class="flex h-full flex-1 flex-col gap-4 rounded-lg bg-slate-50 shadow-[0_0_4px_rgba(0,0,0,0.1)] min-w-40 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
            <div class="w-[230px] h-[230px] rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
            <img src="${product.thumbnail_url}" alt="Product" class="max-w-full max-h-full object-contain" />
             </div>
              <div class="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                <div>
                  <p class="text-[#0d141c] text-base font-medium leading-normal">
                    ${product.title}
                  </p>
                  <p class="text-[#49739c] text-sm font-normal leading-normal">
                    ${product.description} $${product.price}
                  </p>
                </div>
                <button
                  class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#e7edf4] text-[#0d141c] text-sm font-bold leading-normal tracking-[0.015em]">
                  <span class="truncate">${product.overlay_label}</span>
                </button>
              </div>
            </div>
          `;
          productsContainer.appendChild(productDiv);
        });
      }
    });
  }

  loadData(); // starts everything
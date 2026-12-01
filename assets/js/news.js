document.querySelectorAll("[data-news-rows]").forEach((region) => {
  const rows = Array.from(region.querySelector("table").rows).slice(0, Number(region.dataset.newsRows));
  const fitRows = () => {
    const height = rows.reduce((total, row) => total + row.getBoundingClientRect().height, 0);
    region.style.maxHeight = Math.ceil(height) + "px";
  };

  fitRows();
  const observer = new ResizeObserver(fitRows);
  rows.forEach((row) => observer.observe(row));
});

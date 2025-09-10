// components/Pagination.jsx
import React from 'react';

function Pagination({ currentPage, totalPages, onPageChange, disabled }) {
	if (totalPages <= 1) return null;

	const goTo = (p) => {
		if (p < 1 || p > totalPages || p === currentPage || disabled) return;
		onPageChange(p);
	};

	const buildPages = () => {
		const pages = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) pages.push(i);
			return pages;
		}

		// Smart/compact: first, around current, last
		pages.push(1);
		const left = Math.max(2, currentPage - 1);
		const right = Math.min(totalPages - 1, currentPage + 1);

		if (left > 2) pages.push('...');
		for (let i = left; i <= right; i++) pages.push(i);
		if (right < totalPages - 1) pages.push('...');
		pages.push(totalPages);

		return pages;
	};

	const items = buildPages();

	return (
		<nav className="pagination" aria-label="Pagination">
			<button
				type="button"
				className="page-btn prev"
				onClick={() => goTo(currentPage - 1)}
				disabled={disabled || currentPage === 1}
				aria-label="Previous page"
			>
				‹
			</button>

			{items.map((it, idx) =>
				it === '...' ? (
					<span key={`dots-${idx}`} className="page-dots" aria-hidden>
						…
					</span>
				) : (
					<button
						key={it}
						type="button"
						className={`page-btn number ${it === currentPage ? 'active' : ''}`}
						onClick={() => goTo(it)}
						disabled={disabled}
						aria-current={it === currentPage ? 'page' : undefined}
					>
						{it}
					</button>
				),
			)}

			<button
				type="button"
				className="page-btn next"
				onClick={() => goTo(currentPage + 1)}
				disabled={disabled || currentPage === totalPages}
				aria-label="Next page"
			>
				›
			</button>
		</nav>
	);
}

export default Pagination;

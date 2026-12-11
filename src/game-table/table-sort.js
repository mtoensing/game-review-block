document.addEventListener( 'DOMContentLoaded', function () {
	const tables = Array.from(
		document.querySelectorAll( '[data-game-review-table]' )
	);

	if ( ! tables.length ) {
		return;
	}

	// Avoid recalculating the column map repeatedly
	const columnMap = { rating: 0, title: 1, date: 2 };

	function updateURLParameter( param, value ) {
		const url = new URL( window.location );
		url.searchParams.set( param, value );
		window.history.replaceState( {}, '', url );
	}

	function getSortParams() {
		const urlParams = new URLSearchParams( window.location.search );
		const columnName = urlParams.get( 'column' );
		return {
			column: columnMap[ columnName ] ?? NaN,
			order: urlParams.get( 'order' ) === 'asc',
		};
	}

	function initTableSort( table ) {
		const headers = Array.from( table.querySelectorAll( 'th' ) );
		const tBody = table.tBodies[ 0 ];

		if ( ! headers.length || ! tBody ) {
			return;
		}

		const rows = Array.from( tBody.querySelectorAll( 'tr' ) );
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		);
		let rowAnimations = [];

		function sortTable( column, asc, intro = false ) {
			const dirModifier = asc ? 1 : -1;
			const previousRows = rows.slice();

			rows.sort( ( a, b ) => {
				const aCell = a.cells[ column ];
				const bCell = b.cells[ column ];

				const aColTime = aCell?.getAttribute( 'data-time' );
				const bColTime = bCell?.getAttribute( 'data-time' );

				if ( aColTime && bColTime ) {
					return (
						( Number.parseInt( aColTime, 10 ) -
							Number.parseInt( bColTime, 10 ) ) *
						dirModifier
					);
				}

				// Treat ratings like "9/10" and "9.5/10" as numbers.
				if ( column === columnMap.rating ) {
					const aNum = parseFloat( aCell.textContent.trim() );
					const bNum = parseFloat( bCell.textContent.trim() );

					if ( ! isNaN( aNum ) && ! isNaN( bNum ) ) {
						return ( aNum - bNum ) * dirModifier;
					}
				}

				const aColText = aCell.textContent.trim().toLowerCase();
				const bColText = bCell.textContent.trim().toLowerCase();
				return (
					aColText.localeCompare( bColText, undefined, {
						numeric: true,
					} ) * dirModifier
				);
			} );

			const orderChanged = rows.some(
				( row, index ) => row !== previousRows[ index ]
			);
			if ( ! orderChanged && ! intro ) {
				return;
			}

			// Capture the displayed positions so another click can interrupt a move.
			const previousPositions = reducedMotion.matches
				? null
				: new Map(
						rows.map( ( row ) => [
							row,
							row.getBoundingClientRect(),
						] )
				  );
			rowAnimations.forEach( ( animation ) => animation.cancel() );
			rowAnimations = [];

			if ( orderChanged ) {
				const fragment = document.createDocumentFragment();
				rows.forEach( ( row ) => fragment.appendChild( row ) );
				tBody.replaceChildren( fragment );
			}

			if ( ! previousPositions ) {
				return;
			}

			const viewportHeight = window.innerHeight;
			const visibleTop = Math.max( 0, tBody.getBoundingClientRect().top );
			const positions = rows.map( ( row ) =>
				row.getBoundingClientRect()
			);

			rows.forEach( ( row, index ) => {
				const before = previousPositions.get( row );
				const after = positions[ index ];
				const offset = before.top - after.top;
				if (
					( ! offset && ! intro ) ||
					( ( before.bottom <= 0 || before.top >= viewportHeight ) &&
						( after.bottom <= 0 || after.top >= viewportHeight ) )
				) {
					return;
				}

				// Stagger by destination so the visible rows settle from top to bottom.
				const delay = Math.max(
					0,
					Math.min( 105, ( after.top - visibleTop ) * 0.22 )
				);
				const longMove =
					! offset || Math.abs( offset ) > after.height * 2;
				const distance = longMove
					? ( Math.sign( offset ) || 1 ) * 18
					: offset;
				rowAnimations.push(
					row.animate(
						[
							{
								transform: `translate3d(0, ${ distance }px, 0)`,
								opacity: longMove ? 0 : 1,
							},
							{ transform: 'translate3d(0, 0, 0)', opacity: 1 },
						],
						{
							delay,
							fill: 'backwards',
							duration: 360,
							easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
						}
					)
				);
			} );
		}

		function updateHeaderClasses( index, asc ) {
			headers.forEach( ( header, i ) => {
				header.classList.toggle( 'th-sort-asc', i === index && asc );
				header.classList.toggle( 'th-sort-desc', i === index && ! asc );
			} );
		}

		let { column, order } = getSortParams();

		if ( isNaN( column ) ) {
			column = columnMap.rating;
			order = false;
			updateURLParameter( 'column', 'rating' );
			updateURLParameter( 'order', 'desc' );
		}

		let initialSortObserver;

		updateHeaderClasses( column, order );
		if ( reducedMotion.matches ) {
			sortTable( column, order );
		} else {
			// Wait until the viewport reveals more than the edge of the first row.
			initialSortObserver = new window.IntersectionObserver(
				( [ entry ], observer ) => {
					if ( ! entry.isIntersecting ) {
						return;
					}

					observer.disconnect();
					sortTable( column, order, true );
				},
				{ rootMargin: '0px 0px -100px 0px' }
			);
			initialSortObserver.observe( tBody );
		}

		headers.forEach( ( headerCell, index ) => {
			headerCell.addEventListener( 'click', () => {
				initialSortObserver?.disconnect();
				const isAscending =
					headerCell.classList.contains( 'th-sort-asc' );
				const newIsAscending = ! isAscending;

				sortTable( index, newIsAscending );
				updateHeaderClasses( index, newIsAscending );

				const columnName = Object.keys( columnMap ).find(
					( key ) => columnMap[ key ] === index
				);
				updateURLParameter( 'column', columnName );
				updateURLParameter( 'order', newIsAscending ? 'asc' : 'desc' );
			} );
		} );
	}

	tables.forEach( initTableSort );
} );

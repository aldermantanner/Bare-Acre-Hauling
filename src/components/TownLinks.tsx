import { Link } from 'react-router-dom';
import { TOWN_PAGES, townPath } from '../data/towns';

export function TownLinks() {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-3">
      {TOWN_PAGES.map((town) => (
        <li key={town.slug}>
          <Link
            to={townPath(town.slug)}
            className="flex min-h-11 items-center font-semibold text-forest hover:text-ember-deep"
          >
            {town.city}
          </Link>
        </li>
      ))}
    </ul>
  );
}

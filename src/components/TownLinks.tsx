import { Link } from 'react-router-dom';
import { TOWN_GROUPS, TOWN_PAGES, townPath } from '../data/towns';

export function TownLinks() {
  return (
    <div className="mt-4 space-y-8">
      {TOWN_GROUPS.map((group) => {
        const towns = TOWN_PAGES.filter((town) => town.group === group.id);
        return (
          <div key={group.id}>
            <h3 className="text-sm font-semibold text-[#5C564C]">{group.title}</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-4">
              {towns.map((town) => (
                <li key={town.slug}>
                  <Link
                    to={townPath(town.slug)}
                    className="flex min-h-11 items-center font-semibold text-forest hover:text-ember-deep"
                  >
                    {town.pickerName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import * as Select from '@radix-ui/react-select';

import {
  archiveProjects,
  projectCategories,
  type ProjectCategory,
} from '../data/projects';

import { WorkGrid } from './WorkGrid';
import { ProjectArchive } from './ProjectArchive';
import { ProjectTimeline } from './ProjectTimeline';
import {
  useWorkPreference,
  WORK_RESET_EVENT,
} from './ProjectNavigation';

import './work-archive.css';

type View = 'Archive' | 'Timeline' | 'Grid';
type Category = 'All work' | ProjectCategory;

const categoryLabels: Record<string, string> = {
  'Product & UX/UI Design': 'Product & UX/UI',
  'Graphic Design & Marketing': 'Graphics & Marketing',
  'Immersive Media & Games': 'Immersive Media',
  'Animation & Art': 'Animation & Art',
  'Data & AI': 'Data & AI',
  'All work': 'All work',
};

const visibleCategories = projectCategories.filter(
  (category) =>
    !['Full-Stack Development', 'Branding'].includes(category)
);

const categories: Category[] = [
  ...visibleCategories,
  'All work',
];

const defaultCategory: Category = visibleCategories[0] ?? 'All work';

// This flag lives only in the current browser document.
// React Router navigation keeps it; a browser refresh clears it.
let hasMountedWorkSection = false;

const years = [
  ...new Set(
    archiveProjects.flatMap((project) => project.years)
  ),
].sort((a, b) => b - a);

type DropdownOption = {
  value: string;
  label: string;
};

interface GlassDropdownProps {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
}

function GlassDropdown({
  label,
  value,
  options,
  onChange,
}: GlassDropdownProps) {
  return (
    <div className="flex items-center gap-2">

      <span className="text-sm text-gray-600 dark:text-gray-400">
        {label}
      </span>

      <Select.Root
        value={value}
        onValueChange={onChange}
      >

        <Select.Trigger
          aria-label={label}
          className="inline-flex items-center justify-between gap-4 rounded-full px-5 py-2.5 bg-white/60 dark:bg-white/10 border border-white/40 dark:border-white/20 backdrop-blur-xl text-sm font-medium text-gray-800 dark:text-white shadow-sm hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
        >
          <Select.Value />

          <Select.Icon>
            <ChevronDown
              size={15}
              className="text-gray-500 dark:text-gray-400"
            />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={8}
            className="z-[100] min-w-[150px] overflow-hidden rounded-2xl border border-rose-100 dark:border-white/15 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl shadow-xl"
          >
            <Select.Viewport className="p-1.5">

              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl text-sm text-gray-700 dark:text-gray-200 cursor-pointer outline-none data-[highlighted]:bg-rose-100 dark:data-[highlighted]:bg-rose-500/20 data-[highlighted]:text-rose-600 dark:data-[highlighted]:text-rose-300 data-[state=checked]:font-semibold"
                >
                  <Select.ItemText>
                    {option.label}
                  </Select.ItemText>

                  <Select.ItemIndicator>
                    <Check
                      size={15}
                      className="text-rose-500"
                    />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}

            </Select.Viewport>
          </Select.Content>
        </Select.Portal>

      </Select.Root>
    </div>
  );
}

export function WorkSection() {
  // Read the existing preferences for returning from a project.
  const [navigationView, setNavigationView] =
    useWorkPreference<View>('view', 'Archive');

  const [navigationCategory, setNavigationCategory] =
    useWorkPreference<Category>('category', defaultCategory);

  const [navigationYear, setNavigationYear] =
    useWorkPreference<string>('year', 'all');

  const [navigationSelection, setNavigationSelection] =
    useWorkPreference<string>('selection', '');

  // On a new document (including a browser refresh), use the defaults.
  // On an in-app return to My Work, restore the last selection and filters.
  const [view, setView] = useState<View>(() =>
    hasMountedWorkSection &&
    ['Archive', 'Timeline', 'Grid'].includes(navigationView)
      ? navigationView
      : 'Archive'
  );

  const [category, setCategory] = useState<Category>(() =>
    hasMountedWorkSection && categories.includes(navigationCategory)
      ? navigationCategory
      : defaultCategory
  );

  const [year, setYear] = useState<string>(() =>
    hasMountedWorkSection &&
    (navigationYear === 'all' ||
      years.some((value) => String(value) === navigationYear))
      ? navigationYear
      : 'all'
  );

  const [selection, setSelection] = useState<string>(() =>
    hasMountedWorkSection ? navigationSelection : ''
  );

  // Set this only after mounting, not inside the state initializers.
  // This also works with React Strict Mode's extra render.
  useEffect(() => {
    hasMountedWorkSection = true;
  }, []);

  // Reset when Home or the navigation logo is clicked.
  useEffect(() => {
    const handleHomeReset = () => {
      setView('Archive');
      setCategory(defaultCategory);
      setYear('all');
      setSelection('');
    };

    window.addEventListener(
      WORK_RESET_EVENT,
      handleHomeReset
    );

    return () => {
      window.removeEventListener(
        WORK_RESET_EVENT,
        handleHomeReset
      );
    };
  }, []);

  const projects = useMemo(() => {
    return archiveProjects.filter((project) => {
      const matchesCategory =
        category === 'All work' ||
        project.categories.includes(category);

      const matchesYear =
        year === 'all' ||
        project.years.includes(Number(year));

      return matchesCategory && matchesYear;
    });
  }, [category, year]);

  // An empty or invalid selection always shows the first matching project.
  const activeId = projects.some(
    (project) => project.id === selection
  )
    ? selection
    : projects[0]?.id ?? '';

  useEffect(() => {
    if (navigationView !== view) setNavigationView(view);
    if (navigationCategory !== category) setNavigationCategory(category);
    if (navigationYear !== year) setNavigationYear(year);
    if (navigationSelection !== activeId) setNavigationSelection(activeId);
  }, [
    view,
    category,
    year,
    activeId,
    navigationView,
    navigationCategory,
    navigationYear,
    navigationSelection,
    setNavigationView,
    setNavigationCategory,
    setNavigationYear,
    setNavigationSelection,
  ]);

  const handleCategoryChange = (
    nextCategory: Category
  ) => {
    setCategory(nextCategory);
    setYear('all');
    setSelection('');
  };

  const handleYearChange = (nextYear: string) => {
    setYear(nextYear);
    setSelection('');
  };

  const handleViewChange = (nextView: View) => {
    setView(nextView);
    setSelection('');
  };

  const resetFilters = () => {
    setCategory('All work');
    setYear('all');
    setSelection('');
  };

  return (
    <section
      id="work"
      className="work-section py-20 px-6 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="mb-8 text-center">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            My Work
          </h2>
        </div>

        {/* Filter Toolbar */}

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-5 mb-6 border-b border-gray-900/10 dark:border-white/10">

          {/* Categories */}

          <div className="flex flex-wrap items-center justify-center xl:justify-start gap-2">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => handleCategoryChange(item)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
                  category === item
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl shadow-rose-500/40'
                    : 'bg-transparent text-gray-600 dark:text-gray-400 hover:text-rose-500 dark:hover:text-rose-400'
                }`}
              >
                {categoryLabels[item] ?? item}
              </button>
            ))}

          </div>

          {/* Dropdowns */}

          <div className="flex flex-wrap items-center justify-center xl:justify-end gap-4 shrink-0">

            <GlassDropdown
              label="View"
              value={view}
              options={[
                {
                  value: 'Archive',
                  label: 'Archive',
                },
                {
                  value: 'Timeline',
                  label: 'Timeline',
                },
                {
                  value: 'Grid',
                  label: 'Grid',
                },
              ]}
              onChange={(value) => handleViewChange(value as View)}
            />

            <GlassDropdown
              label="Year"
              value={year}
              options={[
                {
                  value: 'all',
                  label: 'All years',
                },
                ...years.map((value) => ({
                  value: String(value),
                  label: String(value),
                })),
              ]}
              onChange={handleYearChange}
            />

          </div>

        </div>

        {/* Project Views */}

        {projects.length === 0 ? (

          <div className="py-20 text-center">

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              No projects match these filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium shadow-lg shadow-rose-500/30"
            >
              Clear filters
            </button>

          </div>

        ) : view === 'Archive' ? (

          <ProjectArchive
            key={`${category}-${year}`}
            projects={projects}
            activeId={activeId}
            setActiveId={setSelection}
          />

        ) : view === 'Timeline' ? (

          <ProjectTimeline
            projects={projects}
            selectedYear={year}
          />

        ) : (

          <WorkGrid projects={projects} />

        )}

      </div>
    </section>
  );
}
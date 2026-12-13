// Nav_Search.tsx
export default function Nav_Search(props: { mobile?: boolean }) {
  return (
    <div class={props.mobile ? "relative mt-3 md:hidden" : "relative hidden md:block"}>
      <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
        </svg>
      </div>
      <input 
        type="text" 
        class="block w-full ps-9 pe-3 py-1 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-full focus:ring-brand focus:border-brand shadow-xs placeholder:text-body" 
        placeholder="Search..." 
      />
    </div>
  );
}

// Separate component for the Mobile Toggle Button to keep Nav clean
export function SearchToggle() {
  return (
    <button type="button" data-collapse-toggle="navbar-search" class="flex items-center justify-center md:hidden text-body hover:text-heading bg-transparent border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary rounded-base text-sm w-10 h-10 focus:outline-none">
      <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
      </svg>
      <span class="sr-only">Search</span>
    </button>
  );
}
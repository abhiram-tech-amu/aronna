-- Create the items table
create table public.items (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  seller_id uuid references auth.users not null,
  title text not null,
  price numeric not null,
  category text not null,
  condition text not null,
  description text,
  emoji text,
  image_url text,
  status text default 'active'
);

-- Migration command for existing tables:
-- ALTER TABLE public.items ADD COLUMN image_url text;

-- Enable Row Level Security
alter table public.items enable row level security;

-- Create policies
create policy "Public items are viewable by everyone."
  on public.items for select
  using ( true );

create policy "Users can insert their own items."
  on public.items for insert
  with check ( auth.uid() = seller_id );

-- Optional: Allow users to update their own items
create policy "Users can update their own items."
  on public.items for update
  using ( auth.uid() = seller_id );

-- Optional: Allow users to delete their own items
create policy "Users can delete their own items."
  on public.items for delete
  using ( auth.uid() = seller_id );

-- Create messages table
create table public.messages (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  sender_id uuid references auth.users not null,
  receiver_id uuid references auth.users not null, -- Can be null for support chat? Maybe strict for P2P.
  item_id uuid references public.items, -- Optional, if chatting about an item
  text text not null,
  is_offer boolean default false,
  offer_amount numeric,
  is_read boolean default false
);

-- Enable RLS for messages
alter table public.messages enable row level security;

-- Policies for messages
create policy "Users can view their own messages."
  on public.messages for select
  using ( auth.uid() = sender_id or auth.uid() = receiver_id );

create policy "Users can insert messages they send."
  on public.messages for insert
  with check ( auth.uid() = sender_id );

-- Update items table to include image_url
alter table public.items add column image_url text;

-- (Optional) Policy update for items if needed, but existing ones should cover 'image_url' as part of the row.

-- Create storage bucket 'item-images' via SQL is not fully standard/easy, better to instruct user.
-- But we can try to set up policies for storage objects if the bucket exists.

-- Allow public access to item-images bucket
create policy "Public Access to Item Images"
on storage.objects for select
using ( bucket_id = 'item-images' );

-- Allow authenticated users to upload images
create policy "Authenticated Users can Upload Images"
on storage.objects for insert
with check ( bucket_id = 'item-images' and auth.role() = 'authenticated' );

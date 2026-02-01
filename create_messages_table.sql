-- Create messages table
create table public.messages (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  sender_id uuid references auth.users not null,
  receiver_id uuid references auth.users not null,
  item_id uuid references public.items,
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

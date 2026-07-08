-- Gemini embeddings are stored as 768-dimensional pgvector values.
-- Existing OpenAI embeddings are incompatible, so clear the table before changing dimensions.
truncate table public.documents;

alter table public.documents
alter column embedding type extensions.vector(768)
using null;

drop function if exists public.match_documents(extensions.vector, double precision, integer);
drop function if exists public.match_documents(extensions.vector(1536), double precision, integer);

create or replace function public.match_documents(
  query_embedding extensions.vector(768),
  match_threshold double precision,
  match_count integer
)
returns table (
  id integer,
  content text,
  similarity double precision
)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    1 - (documents.embedding <=> query_embedding) as similarity
  from public.documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;

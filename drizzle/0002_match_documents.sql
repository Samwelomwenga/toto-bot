DROP FUNCTION IF EXISTS public.match_documents(vector(768), double precision, integer);
--> statement-breakpoint
DROP FUNCTION IF EXISTS public.match_documents(vector, double precision, integer);
--> statement-breakpoint
CREATE OR REPLACE FUNCTION public.match_documents(
  query_embedding vector(768),
  match_threshold double precision,
  match_count integer
)
RETURNS TABLE (
  id integer,
  content text,
  similarity double precision
)
LANGUAGE sql STABLE
AS $$
  SELECT
    documents.id,
    documents.content,
    1 - (documents.embedding <=> query_embedding) AS similarity
  FROM public.documents
  WHERE documents.embedding IS NOT NULL
    AND 1 - (documents.embedding <=> query_embedding) > match_threshold
  ORDER BY documents.embedding <=> query_embedding
  LIMIT match_count;
$$;

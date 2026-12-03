-- Inserção de dados de teste para validação da paginação e das funcionalidades do sistema.
-- Não executado automaticamente; não sobrescreve fichas existentes.
USE progressio;
INSERT INTO treinos (id, nome, exercicios)
SELECT d.id, d.nome,
  CASE WHEN d.id = 'n2-demo-01' THEN JSON_ARRAY(JSON_OBJECT(
    'id', 900001, 'nome', 'Agachamento (demonstração)', 'categoria', 'Pernas',
    'equipamento', 'Barra', 'tipo', 'musculacao', 'series', 3,
    'repeticoes', 10, 'carga', 20)) ELSE JSON_ARRAY() END
FROM (
  SELECT 'n2-demo-01' AS id, 'N2 Demo 01' AS nome UNION ALL
  SELECT 'n2-demo-02', 'N2 Demo 02' UNION ALL
  SELECT 'n2-demo-03', 'N2 Demo 03' UNION ALL
  SELECT 'n2-demo-04', 'N2 Demo 04' UNION ALL
  SELECT 'n2-demo-05', 'N2 Demo 05' UNION ALL
  SELECT 'n2-demo-06', 'N2 Demo 06' UNION ALL
  SELECT 'n2-demo-07', 'N2 Demo 07' UNION ALL
  SELECT 'n2-demo-08', 'N2 Demo 08' UNION ALL
  SELECT 'n2-demo-09', 'N2 Demo 09' UNION ALL
  SELECT 'n2-demo-10', 'N2 Demo 10' UNION ALL
  SELECT 'n2-demo-11', 'N2 Demo 11'
) d
WHERE NOT EXISTS (SELECT 1 FROM treinos t WHERE t.id = d.id OR t.nome = d.nome);

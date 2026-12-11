-- Input reviews contain exactly one written review per app + review_id.
-- Input labels may include multiple journeys, sentiments, and contexts.
CREATE VIEW ratings AS
SELECT app, strftime(day, '%Y-%m') AS month, rating, COUNT(DISTINCT review_id) AS n
FROM reviews
GROUP BY app, month, rating;

CREATE VIEW themes AS
SELECT r.app, strftime(r.day, '%Y-%m') AS month, l.journey, l.sentiment, COUNT(DISTINCT r.review_id) AS n
FROM reviews AS r
JOIN labels AS l USING (app, review_id)
WHERE (r.rating <= 2 AND l.sentiment = 'friction')
   OR (r.rating >= 4 AND l.sentiment = 'praise')
GROUP BY r.app, month, l.journey, l.sentiment;

CREATE VIEW contexts AS
SELECT r.app, strftime(r.day, '%Y-%m') AS month, l.journey, l.sentiment, l.context, COUNT(DISTINCT r.review_id) AS n
FROM reviews AS r
JOIN labels AS l USING (app, review_id)
WHERE (r.rating <= 2 AND l.sentiment = 'friction')
   OR (r.rating >= 4 AND l.sentiment = 'praise')
GROUP BY r.app, month, l.journey, l.sentiment, l.context;

-- The January drill-down measures concentration by review date.
CREATE VIEW january_daily AS
WITH trading_friction AS (
  SELECT DISTINCT app, review_id FROM labels
  WHERE journey = 'Trading' AND sentiment = 'friction'
)
SELECT r.app, strftime(r.day, '%Y-%m-%d') AS day, COUNT(*) AS volume,
       COUNT(*) FILTER (WHERE r.rating <= 2) AS low,
       COUNT(*) FILTER (WHERE r.rating <= 2 AND t.review_id IS NOT NULL) AS trading
FROM reviews AS r
LEFT JOIN trading_friction AS t USING (app, review_id)
WHERE r.day >= DATE '2021-01-01' AND r.day < DATE '2021-02-01'
GROUP BY r.app, r.day;

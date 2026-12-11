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

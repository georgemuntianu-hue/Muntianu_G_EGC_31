float stripes(vec2 p)
{
    return step(0.5, fract(p.x));
}

float checker(vec2 p)
{
    return mod(floor(p.x) + floor(p.y), 2.0);
}

float gridLines(vec2 p)
{
    vec2 f = fract(p);
    return 1.0 - step(uLineWidth, f.x) * step(uLineWidth, f.y);
}
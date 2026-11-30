float t = vUV.y * uRepeat - uTime * uSpeed;

vec3 palette(float t)
{
    return uA + uB * cos(6.2831853 * (uC * t + uD));
}
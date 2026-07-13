<?php

namespace PPStart\Catalog;

class Transformer
{
    public static function keysToCamelCase(array $array): array
    {
        $camelCasedArray = [];

        foreach ($array as $key => $value) {
            if (is_string($key)) {
                $key = lcfirst(str_replace(' ', '', ucwords(str_replace('_', ' ', $key))));
            }

            if (is_array($value)) {
                $value = self::keysToCamelCase($value);
            }

            $camelCasedArray[$key] = $value;
        }

        return $camelCasedArray;
    }
}

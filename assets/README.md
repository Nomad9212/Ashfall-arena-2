# Arena asset library

Two original Poly Haven diffuse texture JPEG files, copied byte-for-byte from the listed public CC0 mirror. Source Git blob IDs match the destination blobs; manifest SHA-256 values are recorded from the mirror's manifest. Both are CC0-1.0: https://creativecommons.org/publicdomain/zero/1.0/ . Credits and source links are retained in manifest.json. No other third-party art packs are bundled yet.

## Integration

The asset loader uses local relative paths, asynchronously refreshes cached backgrounds, and falls back to the procedural surfaces on missing/failed images or when Environment textures is disabled. The existing arena map, collision, rules and character models are unchanged. Arena view is now the default. Forest retains its original terrain art. No runtime calls to asset websites. Both views remain available.

## Planned folders

- environments, textures, props: surface and stage art
- characters, creatures, weapons, animations: model/sprite assets
- effects, audio: presentation assets
- licenses: provenance and permissions

Only textures and license records are populated in this first pass. Add actual files and manifest records as packs are imported; Git does not store empty directories.

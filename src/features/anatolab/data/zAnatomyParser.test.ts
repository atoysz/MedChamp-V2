import test from 'node:test';
import assert from 'node:assert/strict';
import { parseZAnatomyMeshName, resolveOriginalMeshName } from './zAnatomyParser';

test('resolveOriginalMeshName prefers unsanitized glTF node names over dot-stripped primitive names', () => {
  // Single-primitive glTF node
  assert.equal(
    resolveOriginalMeshName({
      name: 'Humerusr',
      userData: { name: 'Humerus.r' },
      parent: { name: 'Skeletal', userData: {} },
    }),
    'Humerus.r'
  );

  // Multi-primitive glTF node group (Three.js GLTFLoader turns Radius.r -> Group(userData.name='Radius.r') > Mesh(name='Radiusr_1'))
  assert.equal(
    resolveOriginalMeshName({
      name: 'Radiusr_1',
      userData: {},
      parent: { name: 'Radiusr', userData: { name: 'Radius.r' } },
    }),
    'Radius.r'
  );
  assert.equal(
    resolveOriginalMeshName({
      name: 'Radiusl_2',
      userData: {},
      parent: { name: 'Radiusl', userData: { name: 'Radius.l' } },
    }),
    'Radius.l'
  );

  // Fallbacks when userData.name is absent
  assert.equal(
    resolveOriginalMeshName({
      name: 'CustomMesh',
      userData: {},
      parent: { name: 'Group', userData: {} },
    }),
    'CustomMesh'
  );
});

test('parseZAnatomyMeshName parses laterality, Blender/primitive suffixes, and outer parentheses cleanly', () => {
  assert.deepEqual(parseZAnatomyMeshName('Radius.r'), {
    rawName: 'Radius.r',
    baseName: 'Radius',
    label: 'Right Radius',
    side: 'right',
  });

  assert.deepEqual(parseZAnatomyMeshName('Radius.l'), {
    rawName: 'Radius.l',
    baseName: 'Radius',
    label: 'Left Radius',
    side: 'left',
  });

  assert.deepEqual(parseZAnatomyMeshName('(Ulnar recurrent artery).r'), {
    rawName: '(Ulnar recurrent artery).r',
    baseName: 'Ulnar Recurrent Artery',
    label: 'Right Ulnar Recurrent Artery',
    side: 'right',
  });

  assert.deepEqual(parseZAnatomyMeshName('Biceps_brachii.l.001'), {
    rawName: 'Biceps_brachii.l.001',
    baseName: 'Biceps Brachii',
    label: 'Left Biceps Brachii',
    side: 'left',
  });

  assert.equal(parseZAnatomyMeshName('Radius_1').label, 'Radius');
});

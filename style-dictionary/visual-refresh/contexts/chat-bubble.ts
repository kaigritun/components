// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0
import merge from 'lodash/merge.js';

import { expandDensityDictionary } from '../../utils/index.js';
import { StyleDictionary } from '../../utils/interfaces.js';
import { tokens as parentTokens } from '../spacing.js';

const spacingTokens: StyleDictionary.SpacingDictionary = {
  spaceContainerHorizontal: '{spaceScaledS}',
  spaceCardVertical: '{spaceScaledS}',
};

const borderTokens: StyleDictionary.BordersDictionary = {
  borderRadiusContainer: '{borderRadiusChatBubble}',
};

const expandedSpacingTokens: StyleDictionary.ExpandedDensityScopeDictionary = expandDensityDictionary(
  merge({}, parentTokens, spacingTokens)
);

const expandedTokens = {
  ...expandedSpacingTokens,
  ...borderTokens,
};
export { expandedTokens as tokens };

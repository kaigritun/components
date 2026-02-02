// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0
import React, { useState } from 'react';

import { Box, Button, ExpandableSection, Header, Modal, Pagination, SpaceBetween, Table } from '~components';

interface Item {
  id: string;
  name: string;
  status: string;
}

function generateItems(count: number): Item[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `item-${i + 1}`,
    name: `Item ${i + 1}`,
    status: i % 2 === 0 ? 'Active' : 'Inactive',
  }));
}

function DynamicContentModal({
  visible,
  onDismiss,
  position,
}: {
  visible: boolean;
  onDismiss: () => void;
  position?: 'center' | 'top';
  topOffset?: number;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  const allItems = generateItems(25);
  const pagesCount = Math.ceil(allItems.length / itemsPerPage);
  const currentItems = allItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Modal
      visible={visible}
      onDismiss={onDismiss}
      header={`Dynamic Content Modal - ${position === 'top' ? 'Top Anchored' : 'Centered'}`}
      closeAriaLabel="Close modal"
      size="large"
      position={position}
      footer={
        <Box float="right">
          <SpaceBetween direction="horizontal" size="xs">
            <Button variant="link" onClick={onDismiss}>
              Cancel
            </Button>
            <Button variant="primary">Save</Button>
          </SpaceBetween>
        </Box>
      }
    >
      <SpaceBetween size="s">
        <Box>
          <SpaceBetween size="s">
            <Header variant="h3">Behavior Controls</Header>
            <SpaceBetween direction="horizontal" size="s">
              <Button onClick={() => setItemsPerPage(1)}>1 items/page</Button>
              <Button onClick={() => setItemsPerPage(5)}>5 items/page</Button>
              <Button onClick={() => setItemsPerPage(15)}>10 items/page</Button>
            </SpaceBetween>
          </SpaceBetween>
        </Box>

        <ExpandableSection headerText="Additional Information" defaultExpanded={false}>
          <Box>
            <p>
              This expandable section demonstrates how the modal handles dynamic height changes. When using top-anchored
              positioning (position=&quot;top&quot;), the modal stays fixed at the top and grows downward, preventing
              the disruptive jumping behavior that occurs with centered positioning.
            </p>
            <p>
              The centered modal will shift vertically as this content expands or collapses, which can be jarring for
              users. The top-anchored modal maintains its position, providing a more stable user experience.
            </p>
          </Box>
        </ExpandableSection>

        <Table
          columnDefinitions={[
            {
              id: 'id',
              header: 'ID',
              cell: item => item.id,
            },
            {
              id: 'name',
              header: 'Name',
              cell: item => item.name,
            },
            {
              id: 'status',
              header: 'Status',
              cell: item => item.status,
            },
          ]}
          items={currentItems}
          header={<Header variant="h3">Items Table</Header>}
          pagination={
            <Pagination
              currentPageIndex={currentPage}
              pagesCount={pagesCount}
              onChange={({ detail }) => setCurrentPage(detail.currentPageIndex)}
            />
          }
        />
      </SpaceBetween>
    </Modal>
  );
}

export default function () {
  const [visible, setVisible] = useState(false);

  return (
    <article>
      <h1>Dynamic content modal</h1>
      <Button onClick={() => setVisible(true)}>Show modal</Button>
      <DynamicContentModal visible={visible} onDismiss={() => setVisible(false)} position="top" />
    </article>
  );
}

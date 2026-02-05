// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0
import React, { useState } from 'react';

import {
  Box,
  Button,
  ExpandableSection,
  Header,
  Modal,
  Pagination,
  Select,
  SelectProps,
  SpaceBetween,
  Table,
} from '~components';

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

function DynamicContent() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const allItems = generateItems(25);
  const pagesCount = Math.ceil(allItems.length / itemsPerPage);
  const currentItems = allItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <SpaceBetween size="m">
      <Box>
        <SpaceBetween size="s">
          <Header variant="h3">Behavior Controls</Header>
          <SpaceBetween direction="horizontal" size="s">
            <Button onClick={() => setItemsPerPage(1)}>1 item/page</Button>
            <Button onClick={() => setItemsPerPage(5)}>5 items/page</Button>
            <Button onClick={() => setItemsPerPage(10)}>10 items/page</Button>
          </SpaceBetween>
        </SpaceBetween>
      </Box>

      <ExpandableSection headerText="Additional Information" defaultExpanded={false}>
        <Box>
          <p>
            This expandable section demonstrates how the modal handles dynamic height changes. Observe how different
            modal configurations respond when you expand or collapse this section.
          </p>
          <p>
            With <code>position=&quot;top&quot;</code>, the modal stays fixed at the top and grows downward. With{' '}
            <code>size=&quot;fit-content&quot;</code>, the modal maintains its dimensions and content becomes
            scrollable.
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
  );
}

export default function () {
  const [defaultVisible, setDefaultVisible] = useState(false);
  const [visible, setVisible] = useState(false);
  const [fitContentVisible, setFitContentVisible] = useState(false);
  const [sizeTestVisible, setSizeTestVisible] = useState(false);
  const [selectedSize, setSelectedSize] = useState<SelectProps.Option>({
    label: 'Large (820px)',
    value: 'large',
  });

  const sizeOptions: SelectProps.Options = [
    { label: 'small (320px)', value: 'small' },
    { label: 'medium (600px)', value: 'medium' },
    { label: 'large (820px)', value: 'large' },
    { label: 'x-large (1024px)', value: 'x-large' },
    { label: 'xx-large (1280px)', value: 'xx-large' },
    { label: 'max', value: 'max' },
  ];

  return (
    <article>
      <h1>Dynamic content modal</h1>
      <SpaceBetween size="s">
        <Button onClick={() => setDefaultVisible(true)}>Show default modal with dynamic content</Button>
        <Button onClick={() => setVisible(true)}>Show modal with position=&quot;top&quot;</Button>
        <Button onClick={() => setFitContentVisible(true)}>Show modal with size=&quot;fit-content&quot;</Button>
        <Button onClick={() => setSizeTestVisible(true)}>Show modal with size controls</Button>
      </SpaceBetween>
      <Modal
        header="Default Modal"
        visible={defaultVisible}
        onDismiss={() => setDefaultVisible(false)}
        closeAriaLabel="Close modal"
        size="large"
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={() => setDefaultVisible(false)}>
                Cancel
              </Button>
              <Button variant="primary">Save</Button>
            </SpaceBetween>
          </Box>
        }
      >
        <DynamicContent />
      </Modal>
      <Modal
        header="Modal with position=top"
        visible={visible}
        onDismiss={() => setVisible(false)}
        closeAriaLabel="Close modal"
        size="large"
        position="top"
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={() => setVisible(false)}>
                Cancel
              </Button>
              <Button variant="primary">Save</Button>
            </SpaceBetween>
          </Box>
        }
      >
        <DynamicContent />
      </Modal>
      <Modal
        header="Modal with size=fit-content"
        visible={fitContentVisible}
        onDismiss={() => setFitContentVisible(false)}
        closeAriaLabel="Close modal"
        size="fit-content"
        disableContentPaddings={true}
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={() => setFitContentVisible(false)}>
                Cancel
              </Button>
              <Button variant="primary">Save</Button>
            </SpaceBetween>
          </Box>
        }
      >
        <div style={{ width: '80vw', height: '70vh', padding: '20px', overflow: 'auto' }}>
          <DynamicContent />
        </div>
      </Modal>
      <Modal
        header={`Modal Size Demonstration - Current: ${selectedSize.label}`}
        visible={sizeTestVisible}
        onDismiss={() => setSizeTestVisible(false)}
        closeAriaLabel="Close modal"
        size={selectedSize.value as 'small' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'max'}
        footer={
          <Box float="right">
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={() => setSizeTestVisible(false)}>
                Cancel
              </Button>
              <Button variant="primary">Save</Button>
            </SpaceBetween>
          </Box>
        }
      >
        <SpaceBetween size="l">
          <Box>
            <Header variant="h3">Change Modal Size</Header>
            <Select
              selectedOption={selectedSize}
              onChange={({ detail }) => setSelectedSize(detail.selectedOption)}
              options={sizeOptions}
              placeholder="Select a size"
            />
          </Box>
          <Box>
            <Header variant="h3">Size Options</Header>
            <ul>
              <li>
                <strong>small:</strong> 320px
              </li>
              <li>
                <strong>medium:</strong> 600px
              </li>
              <li>
                <strong>large:</strong> 820px
              </li>
              <li>
                <strong>x-large:</strong> 1000px
              </li>
              <li>
                <strong>xx-large:</strong> 1200px
              </li>
              <li>
                <strong>max:</strong> Variable width
              </li>
            </ul>
          </Box>
        </SpaceBetween>
      </Modal>
    </article>
  );
}

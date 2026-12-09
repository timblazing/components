"use client";

import { Activity, Folder, GitPullRequest } from 'lucide-react';
import {
  BarChart, DataTable, EmptyState, Notice, Page, PageHeader, RowText,
  SectionLabel, StatStrip, Td, Th, Tile, TileRow, Tr,
} from './blocks';

export default function WorkspaceExample() {
  return (
    <Page className="mx-auto max-w-5xl">
      <PageHeader title="Workspace" description="Projects and recent activity." />
      <div className="space-y-4">
        <Notice title="Preview ready" detail="Atlas" action="View activity" href="#activity" />
        <Tile icon={Activity} title="Overview">
          <StatStrip stats={[
            { label: 'Projects', value: 4, foot: 'All active', dot: 'green', href: '#projects' },
            { label: 'Agents', value: 2, foot: 'Working', dot: 'blue' },
            { label: 'Pull requests', value: 3, foot: '1 needs review', dot: 'amber', href: '#activity' },
            { label: 'Deployments', value: 6, suffix: 'this week', foot: 'Last run passed', dot: 'green' },
          ]} />
        </Tile>
        <div id="projects">
          <SectionLabel aside="2 active">Projects</SectionLabel>
          <Tile>
            <TileRow href="#activity"><Folder className="size-4" /><RowText title="Atlas" detail="Team planning" /></TileRow>
            <TileRow><Folder className="size-4" /><RowText title="Harbor" detail="Incident tracking" /></TileRow>
          </Tile>
        </div>
        <div className="grid gap-4 @3xl:grid-cols-2" id="activity">
          <Tile icon={GitPullRequest} title="Recent changes" meta="2">
            <DataTable label="Recent changes" head={<><Th first>Change</Th><Th>Status</Th></>}>
              <Tr><Td first>Atlas navigation</Td><Td>Ready</Td></Tr>
              <Tr><Td first>Harbor activity</Td><Td>In review</Td></Tr>
            </DataTable>
          </Tile>
          <Tile title="Runner usage">
            <BarChart bars={[
              { key: 'atlas', label: 'Atlas', value: 35 },
              { key: 'harbor', label: 'Harbor', value: 72 },
              { key: 'preview', label: 'Preview', value: 88 },
            ]} />
          </Tile>
        </div>
        <Tile title="Alerts"><EmptyState>No alerts.</EmptyState></Tile>
      </div>
    </Page>
  );
}
